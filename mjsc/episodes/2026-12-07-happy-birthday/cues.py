"""Key every on-screen reveal to the moment its words are spoken. Writes rm/src/cues.json (scene-local seconds)."""
import json, os, re
P = os.path.dirname(os.path.abspath(__file__))
T = {s['id']: s for s in json.load(open(os.path.join(P, 'timing.json')))}

CUES = {
 'hook': {'sung': 'sung', 'parties': 'at parties', 'claimed': 'a company', 'giant': 'music giant', 'bill': 'got a bill', 'fought': 'fought',
          'stick': 'stick around', 'who': 'who really', 'judge': 'how a', 'hear': 'hear our'},
 'intro': {'name': 'sound chronicles', 'tag': 'behind'},
 'sisters': {'start': 'starts', 'ky': 'kentucky', 'mildred': 'mildred hill', 'patty': 'and patty', 'melody': 'wrote the melody', 'words': 'patty wrote',
             'tested': 'tested', 'y1893': 'in eighteen', 'book': 'song book', 'not': 'it was not', 'gm': 'good morning'},
 'words': {'where': 'so where', 'nobody': 'nobody', 'y1911': 'in nineteen eleven', 'book': 'book for', 'noauthor': 'no author', 'y1920': 'twenties',
           'same': 'the same', 'spread': 'spread'},
 'broadway': {'show': 'show business', 'y1933': 'thirty three', 'cheer': 'as thousands', 'scene': 'birthday scene', 'y1934': 'thirty four',
              'jessica': 'jessica', 'sued': 'shows producers', 'gm': 'good morning', 'fox': 'fox', 'temple': 'shirley', 'money': 'turning'},
 'copyright': {'y1935': 'in nineteen', 'summy': 'clayton', 'reg': 'registered', 'paper': 'on paper', 'arr': 'arrangement', 'piano': 'easy piano',
               'fortune': 'foundation', 'y1988': 'eighty eight', 'warner': 'warner bought', 'birch': 'birch', 'price': 'twenty five'},
 'money': {'meter': 'meter', 'movie': 'in a movie', 'tv': 'on', 'two': 'two million', 'james': 'steve', 'restaurants': 'restaurants', 'own': 'their own',
           'royal': 'performing', 'law': 'under the', 'y2030': 'twenty thirty'},
 'lawsuit': {'y2013': 'twenty thirteen', 'nelson': 'nelson', 'doc': 'documentary', 'cost': 'cost', 'sued': 'so she', 'others': 'others',
             'marya': 'musician', 'f455': 'four hundred', 'album': 'live album'},
 'ruling': {'date': 'september', 'king': 'george', 'pages': 'forty three', 'reg': 'registration', 'piano': 'piano', 'face': 'on its', 'evidence': 'no credible',
            'conclusion': 'conclusion', 'novalid': 'no valid'},
 'settle': {'settled': 'settled', 'june': 'june', 'drop': 'drop', 'refund': 'refund', 'fourteen': 'fourteen', 'lawyer': 'lawyer', 'victory': 'victory',
            'pd': 'finally'},
 'truth': {'q': 'is it true', 'party': 'at your', 'no': 'no', 'fees': 'fees', 'melody': 'and the melody', 'y1949': 'forty nine', 'words': 'claim rested',
           'what': 'what is true', 'kinder': 'kindergarten', 'valuable': 'valuable', 'everyone': 'belongs'},
 'listen': {'here': 'so here', 'synth': 'our own', 'hill': 'hill', 'y1893': 'eighteen', 'norec': 'no recording'},
 'outro': {'sisters': 'two sisters', 'kinder': 'one kindergarten', 'y1935': 'a nineteen', 'money': 'two million', 'said': 'one', 'what': 'so what',
           'paid': 'paid forever', 'everyone': 'belong to', 'comments': 'comments', 'sub': 'subscribe', 'next': 'next time', 'golden': 'golden',
           'space': 'space', 'finds': 'whatever', 'mj': 'this is m', 'end': 'see you'},
}

def norm(w): return re.sub(r"[^a-z']", '', w.lower())
out, bad = {}, []
for sid, cs in CUES.items():
    words = [[norm(w), t] for w, t in T[sid]['words']]
    out[sid] = {}
    last = 0
    for k, ph in cs.items():
        p = [norm(x) for x in ph.split()]
        hit = None
        for i in range(len(words) - len(p) + 1):
            if all(words[i + j][0].startswith(p[j]) or p[j].startswith(words[i + j][0]) and len(words[i+j][0]) > 2 for j in range(len(p))) and words[i][1] >= last - 0.01:
                hit = words[i][1]; break
        if hit is None:
            bad.append((sid, k, ph)); hit = last + 1.0
        out[sid][k] = round(hit, 2); last = hit
json.dump(out, open(os.path.join(P, 'rm', 'src', 'cues.json'), 'w'), indent=0)
print('missing:', bad)
