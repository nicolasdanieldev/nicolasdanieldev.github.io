#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Recuperação dos recursos do portfólio Nicoverse, sem executar arquivos baixados.
Usa somente HTTPS do site indicado no HTML. Não modifica antivírus ou políticas do Windows.
"""
import argparse
import json
import mimetypes
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import quote

BASE = 'https://nicoverse.netlify.app/'
MAX_BYTES = 25 * 1024 * 1024

def baixar(caminho: str, destino: Path, sobrescrever: bool=False):
    if destino.exists() and destino.stat().st_size and not sobrescrever:
        return 'já existe', None
    url = BASE + quote(caminho, safe='/')
    req=urllib.request.Request(url, headers={'User-Agent':'Nicoverse-Asset-Recovery/1.0', 'Accept':'*/*'})
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            content_type=(resp.headers.get('Content-Type','') or '').lower()
            if int(resp.headers.get('Content-Length','0') or 0) > MAX_BYTES:
                return 'erro', 'Arquivo excede limite permitido'
            data=resp.read(MAX_BYTES+1)
            if len(data)>MAX_BYTES:return 'erro', 'Arquivo excede limite permitido'
            if not data:return 'erro', 'Arquivo vazio'
            # Guard against error pages masquerading as files.
            if 'text/html' in content_type and not caminho.endswith('.html'):
                return 'erro', 'Servidor retornou HTML no lugar do recurso'
            if caminho.lower().endswith(('.png','.jpg','.jpeg','.gif','.webp','.ico')) and data.lstrip()[:10].lower().startswith((b'<!doctype',b'<html')):
                return 'erro', 'Imagem substituída por página HTML'
            destino.parent.mkdir(parents=True, exist_ok=True)
            temp=destino.with_name(destino.name+'.parcial')
            temp.write_bytes(data)
            temp.replace(destino)
            return 'recuperado', len(data)
    except (urllib.error.HTTPError,urllib.error.URLError,TimeoutError,OSError,ValueError) as exc:
        return 'erro', str(exc)

def main():
    ap=argparse.ArgumentParser(description='Baixa recursos estáticos referentes ao HTML original do Nicoverse')
    ap.add_argument('--sobrescrever',action='store_true',help='Atualiza arquivos já presentes')
    args=ap.parse_args()
    pasta=Path(__file__).resolve().parent
    manifesto=json.loads((pasta/'manifesto_arquivos.json').read_text(encoding='utf-8'))
    recursos=manifesto['recursos']
    resultado={'origem':BASE, 'recuperado':[], 'existente':[], 'falhas':[]}
    print('Fonte: '+BASE)
    print('Recursos a recuperar:', len(recursos))
    for i,item in enumerate(recursos,1):
        caminho=item['caminho']
        destino=(pasta/caminho).resolve()
        if not destino.is_relative_to(pasta.resolve()):
            resultado['falhas'].append({'arquivo':caminho, 'motivo':'caminho inválido'})
            continue
        estado, info=baixar(caminho,destino,args.sobrescrever)
        if estado=='recuperado':
            resultado['recuperado'].append({'arquivo':caminho,'bytes':info})
            print(f'[{i}/{len(recursos)}] OK: {caminho} ({info} bytes)')
        elif estado=='já existe':
            resultado['existente'].append(caminho)
            print(f'[{i}/{len(recursos)}] Já existe: {caminho}')
        else:
            resultado['falhas'].append({'arquivo':caminho,'motivo':info,'opcional':item.get('opcional',False)})
            tipo='Opcional ausente' if item.get('opcional',False) else 'Falhou'
            print(f'[{i}/{len(recursos)}] {tipo}: {caminho} — {info}')
    destino=pasta/'relatorio_recuperacao.json'
    destino.write_text(json.dumps(resultado,ensure_ascii=False,indent=2),encoding='utf-8')
    print('\nResumo: recuperados',len(resultado['recuperado']),'| existentes',len(resultado['existente']),'| falhas',len(resultado['falhas']))
    print('Relatório:',destino)
    print('Para testar: python -m http.server 8000 (nesta pasta), depois http://localhost:8000')
    return 0 if not any(not x.get('opcional') for x in resultado['falhas']) else 1

if __name__=='__main__':sys.exit(main())
