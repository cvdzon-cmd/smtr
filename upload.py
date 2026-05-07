"""
SMTR — upload.py
Converteert smtr-cursussen.xlsx naar cursussen.csv
en uploadt alle websitebestanden via FTP naar de server.

Vul hieronder je FTP-gegevens in (staat in je hostingpanel).
"""

import ftplib
import csv
import os
from openpyxl import load_workbook

# =============================================
# CONFIGURATIE — hier invullen
# =============================================
FTP_HOST     = 'ftp.jouwdomein.nl'   # FTP-adres van je hosting
FTP_USER     = 'gebruikersnaam'       # FTP-gebruikersnaam
FTP_PASS     = 'wachtwoord'           # FTP-wachtwoord
FTP_MAP      = '/public_html'         # Map op de server (bijv. /public_html of /htdocs)
# =============================================

SCRIPT_DIR  = os.path.dirname(os.path.abspath(__file__))
EXCEL_FILE  = os.path.join(SCRIPT_DIR, 'smtr-cursussen.xlsx')
CSV_FILE    = os.path.join(SCRIPT_DIR, 'cursussen.csv')

# Bestanden die geüpload worden (pad relatief aan SCRIPT_DIR)
TE_UPLOADEN = [
    'cursussen.csv',
    'index.html',
    'contact.html',
    'css/style.css',
    'js/main.js',
]


def excel_naar_csv():
    print('📊 Excel omzetten naar CSV...')
    wb = load_workbook(EXCEL_FILE, data_only=True)
    ws = wb['Cursussen']
    rijen = list(ws.iter_rows(values_only=True))
    with open(CSV_FILE, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        for rij in rijen:
            writer.writerow(['' if v is None else v for v in rij])
    print(f'   ✓ {CSV_FILE}')


def uploaden_via_ftp():
    print(f'\n📤 Verbinden met {FTP_HOST}...')
    with ftplib.FTP(FTP_HOST) as ftp:
        ftp.login(FTP_USER, FTP_PASS)
        ftp.set_pasv(True)
        print('   ✓ Verbonden')

        for relatief_pad in TE_UPLOADEN:
            lokaal = os.path.join(SCRIPT_DIR, relatief_pad)
            if not os.path.exists(lokaal):
                print(f'   ⚠ Niet gevonden, overgeslagen: {relatief_pad}')
                continue

            remote = FTP_MAP.rstrip('/') + '/' + relatief_pad.replace('\\', '/')
            remote_map = remote.rsplit('/', 1)[0]

            # Submap aanmaken als die nog niet bestaat
            try:
                ftp.mkd(remote_map)
            except ftplib.error_perm:
                pass  # map bestaat al

            with open(lokaal, 'rb') as f:
                ftp.storbinary(f'STOR {remote}', f)
            print(f'   ✓ {relatief_pad}')

    print('\n✅ Upload klaar! De website is bijgewerkt.')


if __name__ == '__main__':
    print('=== SMTR Upload ===\n')
    try:
        excel_naar_csv()
        uploaden_via_ftp()
    except FileNotFoundError as e:
        print(f'\n❌ Bestand niet gevonden: {e}')
        print('   Zorg dat smtr-cursussen.xlsx in dezelfde map staat.')
    except ftplib.all_errors as e:
        print(f'\n❌ FTP-fout: {e}')
        print('   Controleer FTP_HOST, FTP_USER en FTP_PASS bovenin upload.py')
    input('\nDruk op Enter om te sluiten...')
