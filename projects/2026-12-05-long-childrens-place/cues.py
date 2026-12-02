"""Timing for the Remotion build (Dec 5 Children's Place documentary): segment starts, word captions and reveal cues
(phrases as the transcriber heard them), in script order."""
import sys, os, json, shutil
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..'))
import chartography_engine as ce
ce.use_canvas('long')
import whatif_kit as k
P = [
 ('nov6','november sixth twenty'),('sign','puts up the same sign'),('mustgo','everything must go'),('s512','five hundred twelve stores'),('w7200','seven thousand two hundred'),('y1969','since nineteen sixty nine'),
 ('hero1','wait all of them'),('twodays','two days later'),('owner','biggest owner makes'),('m31a','thirty one million dollars'),('half','less than half of what'),
 ('ch1','chapter one everything'),('secaucus','new jersey it sells'),('value','value clothes for kids'),('gym0','it also owns'),('nov8','november eighth'),('closing','closing sales started'),('gift','cards and rewards'),('dec12','december twelfth'),
 ('fort','distribution center in'),('j593','five hundred ninety three'),('j732','seven hundred thirty two'),('j1325','one thousand three hundred twenty five'),
 ('ch2','chapter two the one'),('fy21','fiscal twenty twenty one'),('b192','one point nine two billion'),('fall','every year by'),('fy25','fiscal twenty twenty five'),('b121','one point two one billion'),('p37','thirty seven per cent'),
 ('blames','company blames weaker'),('online','about half of its'),('amazon','even amazon its'),('a1277','one hundred twenty seven point seven'),('a1707','one hundred seventy point seven'),
 ('margin','gross margin drops'),('m415','forty one point five'),('m299','twenty nine point nine'),('cents41','forty one cents'),('cents30','now it is about thirty'),
 ('soft','if this already surprised'),('worse','next part gets worse'),
 ('ch3','chapter three the'),('feb24','february twenty twenty four'),('riyadh','help arrives from'),('mithaq','capital led by'),('p56','fifty six per cent'),('m978','ninety seven point eight million dollars'),('control','is now the controlling owner'),
 ('p61','sixty one per cent'),('lends','it lends money too'),('m151','one hundred fifty one million'),
 ('losses','the losses grow anyway'),('aug1','august first twenty'),('m133','one hundred thirty three million'),('m27','about twenty seven million'),('owes','owes more than it owns'),('assets','assets of seven hundred'),('liab','liabilities of eight hundred'),
 ('ch4','chapter four the thirty'),('gym','in twenty nineteen the'),('m76','seventy six million dollars'),('crazy8','and the crazy eight brand'),('nov22','november twenty second'),('sugar','sugar and jade'),('pj','p j place'),('web','with the web sites'),
 ('base','the base price'),('m31','thirty one million dollars less'),('half2','and crazy eight cost'),('buyer','the buyer is the'),('lender','and its lender'),('ctl','control cost it'),('third','about a third of that'),
 ('notfinal','it is not final'),('court','court must approve'),('bids','december ninth the auction'),('auction','the auction is'),('hearing','hearing december fifteenth'),('suspended','was suspended on'),('nothing','may get nothing'),
 ('end192','of sales in a single year'),('whole','now the whole name'),('unless','shows up on december ninth'),('q','did you shop'),('comments','tell us in the'),
 ('follow','follow the money'),('subscribe','subscribe to chartography'),('tuesday','next tuesday warren'),('house','thirty one thousand five hundred'),('fortune','where does his fortune'),
]
if __name__ == '__main__':
    segs = json.load(open(H + '/segments.json')); words = json.load(open(H + '/words.json')); spk = json.load(open(H + '/speakers.json'))
    dur = ce.duration(H + '/vo.mp3')
    c = ce.Cues(words, dur)
    x = {kk: round(c.at(p), 3) for kk, p in P}
    cw = k.caption_words([(s[0], s[1]) for s in segs], words, dur)
    caps = []
    for i, w in enumerate(cw):
        nxt = cw[i + 1][1] if i + 1 < len(cw) else dur
        caps.append([w[0], round(w[1], 3), round(min(nxt, w[1] + 1.4), 3), w[2]])
    t = {'dur': round(dur, 3), 'seg': [s[1] for s in spk], 'segEnd': [s[2] for s in spk], 'who': [s[0] for s in spk], 'caps': caps, 'x': x}
    json.dump(t, open(H + '/remotion/src/timing.json', 'w'), indent=1)
    shutil.copy(H + '/vo.mp3', H + '/remotion/public/vo.mp3')
    print(ce.sync_report(c, H + '/sync.json'))
