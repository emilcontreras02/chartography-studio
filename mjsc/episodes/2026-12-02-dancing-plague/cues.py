"""Key every on-screen reveal to the moment its words are spoken. Writes rm/src/cues.json (scene-local seconds)."""
import json, os, re
P = os.path.dirname(os.path.abspath(__file__))
T = {s['id']: s for s in json.load(open(os.path.join(P, 'timing.json')))}

CUES = {
 'hook': {'date': 'fourteenth', 'woman': 'a woman', 'dance': 'started to', 'nomusic': 'no music', 'noreason': 'no reason', 'days': 'kept going',
          'month': 'within a month', 'chron': 'by one', 'four': 'four hundred', 'plan': 'official', 'band': 'hire a', 'stick': 'stick around',
          'death': 'dance to death', 'hear': 'recreation'},
 'intro': {'name': 'sound chronicles', 'tag': 'the story'},
 'troffea': {'where': 'strasburg', 'france': 'france', 'empire': 'holy roman', 'woman': 'a woman known', 'happy': 'not a happy', 'twists': 'twists',
             'twirls': 'twirls', 'shakes': 'shakes', 'stop1': "can't seem", 'husband': 'husband', 'collapses': 'collapses', 'next': 'next day',
             'feet': 'swollen', 'again': 'starts again', 'week': 'nearly a week'},
 'spread': {'something': 'something', 'others': 'other people', 'firstweek': 'by the end', 'thirty': 'thirty', 'month': 'within a month',
            'chronicle': 'family', 'four': 'four hundred', 'careful': 'modern', 'fifty': 'between fifty', 'either': 'either way', 'watching': 'watching',
            'nobody': 'nobody knows'},
 'context': {'felt': 'to understand', 'famine': 'famine', 'floods': 'floods', 'disease': 'disease', 'hot': 'brutally', 'hungry': 'hungry',
             'vitus': 'saint called', 'curse': 'curse'},
 'plan': {'doctors': 'doctors', 'natural': 'natural', 'blood': 'overheated', 'cure': 'the cure', 'more': 'more dancing', 'danceit': 'dance it out',
          'council': 'council', 'carpenters': 'carpenters', 'tanners': 'tanners', 'floors': 'dance floors', 'stages': 'build stages', 'horse': 'horse',
          'grain': 'grain', 'pay': 'pay dozens', 'drums': 'drums', 'fiddles': 'fiddles', 'pipes': 'pipes', 'horns': 'horns', 'healthy': 'healthy',
          'think': 'think about', 'party': 'party'},
 'backfire': {'backfires': 'backfires', 'badly': 'badly', 'crowds': 'crowds', 'proof': 'proof', 'reverses': 'reverses', 'stagesdown': 'stages come',
              'banned': 'banned', 'september': 'until september', 'brant': 'sebastian', 'ship': 'ship of', 'exception': 'exception', 'strings': 'string',
              'drums': 'no drums', 'tamb': 'tambourines'},
 'shrine': {'holy': 'planbias', 'wagons': 'wagons', 'saverne': 'salvarn', 'priests': 'priests', 'carving': 'wooden', 'crosses': 'small crosses',
            'shoes': 'red shoes', 'water': 'holy water', 'oil': 'holy oil', 'september': 'by september', 'over': 'is over'},
 'truth': {'q': 'is it true', 'death': 'dance to death', 'solid': 'solid', 'happened': 'dancing happened', 'six': 'six', 'notes': 'doctors', 'sermons': 'sermons',
           'council': 'council', 'record': 'on record', 'famous': 'famous', 'fifteen': 'fifteen', 'later': 'later', 'nosource': 'no source',
           'real': 'is real', 'legend': 'legend'},
 'why': {'why': 'so why', 'ergot': 'ergot', 'rye': 'mould', 'halluc': 'hallucinations', 'blood': 'cuts off', 'couldnt': "couldn't", 'waller': 'john',
         'stress': 'extreme', 'belief': 'strong belief', 'spreading': 'spreading', 'mpi': 'psychogenic', 'only': 'only happened', 'alone': "wasn't alone",
         'year': 'thirteen', 'aachen': 'okhen', 'rhine': 'rhine', 'liege': 'liege', 'utrecht': 'utrecht', 'guinness': 'ginnis'},
 'listen': {'promised': 'promised', 'dontknow': "don't know", 'instruments': 'instruments', 'drums': 'drums', 'fiddles': 'fiddles', 'pipes': 'pipes',
            'horns': 'horns', 'recreation': 'recreation', 'own': 'our own', 'imagine': 'imagine', 'listen': 'and listen'},
 'outro': {'one': 'one woman', 'hundreds': 'hundreds', 'city': 'a city', 'banned': 'then band', 'think': 'what do you think', 'mind': 'mind',
           'bread': 'bread', 'comments': 'comments', 'sub': 'subscribe', 'next': 'next time', 'argument': 'argument', 'filipino': 'filippino',
           'karaoke': 'cariokee', 'mj': 'this is m', 'end': 'see you'},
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
