"""Key every on-screen reveal to the moment its words are spoken. Writes rm/src/cues.json (scene-local seconds)."""
import json, os, re
P = os.path.dirname(os.path.abspath(__file__))
T = {s['id']: s for s in json.load(open(os.path.join(P, 'timing.json')))}

CUES = {
 'hook': {'year': 'in two', 'posted': 'posted', 'question': 'one simple', 'nobody': 'nobody did', 'station': 'radio station', 'djs': 'not the d',
          'fans': 'music fans', 'seventeen': 'seventeen', 'hunted': 'hunted', 'sixty': 'sixty', 'singers': 'singers', 'bands': 'bands', 'hoax': 'hoax',
          'answer': 'answer', 'idea': 'no idea', 'stick': 'stick around', 'who': 'who made', 'machine': 'machine'},
 'intro': {'name': 'sound chronicles', 'tag': 'the story'},
 'tape': {'where': 'northern', 'darius': 'named', 'ndr': 'station', 'record': 'hits record', 'clean': 'keep his', 'talking': 'talking',
          'night': 'one night', 'moody': 'moody', 'mixtape': 'mixtape', 'cure': 'cure', 'xtc': 'x', 'because': 'because he', 'title': 'no title',
          'artist': 'no artist', 'just': 'just a song', 'wrong': 'wrong'},
 'post': {'years': 'years later', 'lydia': 'lydia', 'march': 'eighteenth', 'forums': 'music forums', 'clip': 'shares', 'question': 'question is',
          'replies': 'replies', 'guesses': 'gases', 'dead': 'dead', 'silence': 'silence', 'eleven': 'eleven', 'forgotten': 'forgotten'},
 'viral': {'year': 'then comes', 'reddit': 'community', 'explodes': 'explodes', 'youtubers': 'make', 'week': 'every', 'discord': 'discord',
           'july': 'in july', 'baskerville': 'paul', 'plays': 'plays the', 'hoping': 'hoping', 'nobodydoes': 'nobody does', 'gives': 'gives it',
           'name': 'the most'},
 'suspects': {'wild': 'wild', 'vienna': 'vienna', 'apart': 'falls apart', 'cover': 'cover', 'doom': 'doom', 'gamers': 'gamers', 'thousands': 'thousands',
              'stillnothing': 'still nothing'},
 'found': {'date': 'fourth', 'dutch': 'dutch', 'stops': 'stops', 'paper': 'searching paper', 'lists': 'lists', 'finds': 'finds a', 'keyboard': 'keyboard',
           'asks': 'casually', 'why': 'say why', 'presses': 'presses', 'itsthe': "it's the", 'writes': 'writes back'},
 'band': {'called': 'called', 'kiel': 'from', 'hamburg': 'hamburg', 'formed': 'formed', 'four': 'four', 'ture': 'teuk', 'norbert': 'norbett',
          'michael': 'michael', 'hans': 'hands', 'contest': 'nineteen eighty four', 'demo': 'demo', 'dj': 'most likely', 'split': 'split', 'never': 'never released',
          'craze': 'internet craze', 'noticed': 'noticed'},
 'after': {'best': 'best part', 'seventh': 'seventh', 'acoustic': 'acoustic', 'same': 'same broadcaster', 'december': 'in december', 'cameras': 'six camera',
           'single': 'single', 'twelfth': 'twelfth', 'daughter': 'daughter', 'cassette': 'found a', 'radio': 'went out', 'released': 'released'},
 'truth': {'q': 'is it true', 'real': "what's real", 'seventeen': 'seventeen', 'demo': 'unreleased', 'remember': 'remember', 'wasnt': "what wasn't",
           'ghost': 'ghost', 'hoax': 'hoax', 'small': 'small band', 'station': 'radio station', 'kid': 'one kid', 'twist': 'twist', 'never': 'never on',
           'newspapers': 'newspapers'},
 'listen': {'belongs': 'belongs', 'promised': 'promised', 'dx': 'yamaha', 'glassy': 'glassy', 'punchy': 'punchy', 'pads': 'pads',
            'recreation': 'recreation', 'listen': 'and listen'},
 'outro': {'one': 'one', 'seventeen': 'seventeen', 'sixty': 'sixty', 'band': 'a band', 'think': 'what do you think', 'mystery': 'mystery',
           'solved': 'solved', 'comments': 'comments', 'sub': 'subscribe', 'next': 'next time', 'strasbourg': 'strasburg', 'dancing': 'dancing',
           'hire': 'hire', 'mj': 'this is m', 'end': 'see you'},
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
