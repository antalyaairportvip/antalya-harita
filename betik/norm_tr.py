import re, unicodedata
TR_LOWER = str.maketrans({'I': 'ı', 'İ': 'i'})
ASCII = str.maketrans({'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u'})
KISALT = [
    (r'\b(sokagi|sokak|sok|sk)\b', 'sokak'),
    (r'\b(caddesi|cadde|cad|cd)\b', 'cadde'),
    (r'\b(bulvari|bulvar|bulv|blv|blvd)\b', 'bulvar'),
    (r'\b(mahallesi|mahalle|mah|mh)\b', 'mahalle'),
    (r'\b(yolu)\b', 'yol'),
]


def norm(s):
    """Arama anahtarı: Türkçe küçük harf, aksansız, noktalama yok, kısaltmalar birleşik."""
    s = (s or '').translate(TR_LOWER).lower().translate(ASCII)
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r'(\d)\.(?=\s|$)', r'\1', s)          # "870." → "870"
    s = re.sub(r'[^a-z0-9]+', ' ', s)
    for a, b in KISALT:
        s = re.sub(a, b, s)
    return re.sub(r'\s+', ' ', s).strip()


