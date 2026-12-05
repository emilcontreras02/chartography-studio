"""Timing for the Remotion build (Dec 8 Buffett documentary): segment starts, word captions and reveal cues
(phrases as the transcriber heard them), in script order."""
import sys, os, json, shutil
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..'))
import chartography_engine as ce
ce.use_canvas('long')
import whatif_kit as k
P = [
 ('dec1','december first twenty'),('statement','puts out a statement'),('peace','passed away peacefully'),('a96','he was ninety six'),
 ('forbes','forbes put his'),('b158','one hundred fifty eight billion'),('seventh','seventh richest'),('house','his house cost'),('hero1','wait thirty one'),
 ('y1958','bought it in nineteen'),('seventy','nearly seventy years'),('somewhere','has to go somewhere'),('deadline','there is a deadline'),('d2034','december thirty first twenty'),
 ('ch1','chapter one the'),('beds','five bedrooms in'),('k315b','five hundred dollars in nineteen'),('today','three hundred twenty nine'),('fivem','five million of those'),('mcd','breakfast came from'),('order','picked the order'),('p261','two dollars sixty one'),('p295','two ninety five'),('p317','three seventeen'),
 ('ch2','chapter two the'),('y1942','started in nineteen forty'),('eleven','he was eleven'),('saved','saved one hundred fourteen'),('three','bought three shares'),('p38','thirty eight dollars each'),('p40','sold when they hit'),('climb','climb several times'),
 ('y1956','in nineteen fifty six'),('seven','seven relatives and'),('k105','one hundred five thousand'),('d100','buffett put in one'),
 ('soft','if this already surprised'),('bigger','next part gets bigger'),
 ('ch3','chapter three the'),('y1962','in nineteen sixty two'),('y1965','in nineteen sixty five'),('mill','struggling new england'),('p20','grew about twenty'),('t1','in twenty twenty four it'),('t12','one point two'),
 ('grandpa','if your grandpa'),('m697','six hundred ninety seven million'),('sp','same ten thousand'),('m5','dividends about five million'),('p197','nineteen point seven'),('p105','against ten point five'),('y61','for sixty one years'),('gap','one small gap'),('x138','one hundred thirty eight times'),('past','past returns'),('compound','what compounding did'),
 ('ch4','chapter four the'),('where','where does it go'),('gift','one last gift'),('clA','one hundred eighty two thousand'),('clB','one thousand one hundred sixty two'),('b160','more than one hundred sixty billion'),('four','four family foundations'),('susan','susan thompson'),('kids','three foundations run'),('names','susie howard and peter'),
 ('getthere','have to get there'),('d2034b','by december thirty first'),('ages','his children are seventy'),('quote','he wrote it himself'),('retire','above normal retirement'),('evenly','money moved evenly'),('b20','roughly twenty billion'),('math','that is our math'),
 ('hero2','and the gate foundation'),('nothing','it gets nothing'),('gquote','gates foundation has no money'),('pledge','signed the giving pledge'),('p99','ninety nine per cent of his'),('b60','more than sixty billion'),('howard','his son howard'),('abel','gregg abel'),
 ('end158','a fortune of about'),('endhouse','a thirty one thousand dollar house'),('breakfast','three dollar breakfast'),('promised','promised away long'),('siblings','three siblings'),('q','which buffet lesson'),('comments','tell us in the'),
 ('follow','follow the money'),('subscribe','subscribe for a new'),('saturday','see you next'),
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
