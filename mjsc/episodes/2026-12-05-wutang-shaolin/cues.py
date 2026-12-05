"""Key every on-screen reveal to the moment its words are spoken. Writes rm/src/cues.json (scene-local seconds)."""
import json, os, re
P = os.path.dirname(os.path.abspath(__file__))
T = {s['id']: s for s in json.load(open(os.path.join(P, 'timing.json')))}

CUES = {
 'hook': {'album': 'there is', 'tracks': 'tracks', 'famous': 'famous', 'one': 'only one', 'nodl': 'no download', 'sold': 'sold for', 'seized': 'government',
          'contract': 'by contract', 'year': 'the year', 'stick': 'stick around', 'owns': 'who owns', 'ps': 'playstation', 'murray': 'bill murray'},
 'intro': {'name': 'sound chronicles', 'tag': 'behind'},
 'secret': {'title': 'album is', 'group': 'group is', 'man': 'man behind', 'dutch': 'dutch', 'name': 'goes by', 'circle': 'inner', 'six': 'six years',
            'secret': 'in secret', 'staten': 'staten', 'marrakesh': 'production'},
 'box': {'never': 'never meant', 'art': 'work of art', 'painting': 'painting', 'y14': 'in twenty', 'pressed': 'pressed', 'vault': 'vault', 'casablanca': 'casablanca',
         'deleted': 'master', 'box': 'the two', 'nickel': 'nickel', 'manuscript': 'leather', 'cert': 'certificate'},
 'auction': {'event': 'private listening', 'nyc': 'art collectors', 'auction': 'went up', 'bid': 'winning bid', 'completed': 'completed', 'price': 'the price',
             'expensive': 'most expensive', 'catch': 'catch', 'exploit': 'commercially', 'years': "that's"},
 'buyer': {'who': 'who was', 'dec': 'december', 'name': 'revealed', 'turing': 'the head', 'famous': 'already famous', 'drug': 'drug called', 'pill': 'per pill',
           'rza': 'told', 'charity': 'charity'},
 'seized': {'turn': 'took a turn', 'aug': 'in august', 'trial': 'trial', 'convicted': 'convicted', 'weeks': 'just weeks', 'online': 'online auction',
            'march': 'in march', 'prison': 'prison', 'forfeit': 'forfeit', 'taken': 'was taken', 'gov': 'so now'},
 'pleasr': {'date': 'july', 'conf': 'confidential', 'prosecutor': 'prosecutor', 'quote': 'said', 'months': 'months later', 'crypto': 'crypto',
            'paid': 'reportedly', 'doubled': 'doubled', 'nobody': 'almost nobody'},
 'leak': {'june': 'but in june', 'strange': 'strange', 'live': 'on june', 'audience': 'audience', 'wait': 'wait', 'sued': 'sued', 'tro': 'restraining',
          'aug': 'in august', 'surrender': 'surrender'},
 'truth': {'q': 'is it true', 'legend': 'legend', 'steal': 'steal', 'heist': 'back in', 'great': 'great story', 'rumor': 'unfounded', 'never': 'never part',
           'what': 'what is true', 'copy': 'only one', 'y2103': "can't be", 'parties': 'listening parties'},
 'listen': {'june': 'and in june', 'museum': 'museum', 'hobart': 'hobart', 'ten': 'for ten', 'ps': 'played from', 'waiver': 'listeners had', 'cant': "we can't",
            'nobody': 'nobody can', 'own': 'our own', 'spirit': 'spirit', 'notalbum': 'not the album', 'beat': 'just a beat'},
 'outro': {'six': 'six secret', 'box': 'one silver', 'money': 'million', 'prison': 'prison', 'crypto': 'crypto', 'netflix': 'got its', 'disciple': 'disciple',
           'what': 'so what', 'painting': 'like a painting', 'everyone': 'everyone', 'comments': 'comments', 'sub': 'subscribe', 'next': 'next time',
           'song': 'a song', 'birthday': 'birthday', 'fight': 'long fight', 'mj': 'this is m', 'end': 'see you'},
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
