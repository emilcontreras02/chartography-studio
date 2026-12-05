import json
S = [
("doc","December 1st, 2026. Omaha, Nebraska. Berkshire Hathaway puts out a statement. Warren Buffett has passed away peacefully. He was ninety-six."),
("doc","Forbes put his fortune at about... one hundred fifty-eight billion dollars. The seventh-richest person in the world.\n\nHis house cost thirty-one thousand five hundred."),
("hero","Wait. Thirty-one thousand?"),
("doc","He bought it in 1958 and lived there for nearly seventy years. Now all that money has to go somewhere. And there is a deadline... December 31st, 2034."),
("doc","Chapter one. The thirty-one thousand dollar house."),
("doc","Five bedrooms, in Omaha. Thirty-one thousand five hundred dollars in 1958. That is about three hundred twenty-nine thousand five hundred in today's money.\n\nBy the end, his fortune was worth about five million of those houses.\n\nBreakfast came from McDonald's. He picked the order by how the market was doing. Two dollars sixty-one, two ninety-five, or three seventeen."),
("doc","Chapter two. The hundred dollar partnership."),
("doc","It started in 1942. He was eleven. He had saved one hundred fourteen dollars and seventy-five cents since he was six.\n\nHe bought three shares of Cities Service, at thirty-eight dollars each. He sold when they hit forty. Then he watched the stock climb several times higher.\n\nIn 1956, he started an investment partnership. Seven relatives and friends put in one hundred five thousand dollars. Buffett put in one hundred dollars of his own."),
("hero","If this already surprised you, hit subscribe. The next part gets bigger."),
("doc","Chapter three. The textile mill."),
("doc","In 1962, he began buying shares of a company called Berkshire Hathaway. In 1965, he took control. It was a struggling New England textile mill.\n\nUnder Buffett, Berkshire grew about twenty percent a year. In 2024, it passed one trillion dollars in value. On December 1st, 2026, it closed worth about one point two trillion."),
("doc","If your grandpa put ten thousand dollars into Warren Buffett's company at the end of 1964, it would have been worth about six hundred ninety-seven million dollars at the December 1st close.\n\nThe same ten thousand in the S&P 500, with dividends? About five million.\n\nNineteen point seven percent a year, against ten point five, for sixty-one years. One small gap, every year. At the end, about one hundred thirty-eight times more money.\n\nPast returns don't predict future ones. That is just what compounding did, in one man's company."),
("doc","Chapter four. The 2034 deadline."),
("doc","So where does it go now?\n\nAfter one last gift in November, he still held one hundred eighty-two thousand one hundred forty Class A shares, and one thousand one hundred sixty-two Class B shares. Together, worth more than one hundred sixty billion dollars.\n\nAll of it goes to four family foundations. The Susan Thompson Buffett Foundation. And three foundations run by his children, Susie, Howard and Peter."),
("doc","The shares have to get there, one way or the other, by December 31st, 2034.\n\nHis children are seventy-three, seventy-one and sixty-eight. He wrote it himself... My children are all above normal retirement age.\n\nIf the money moved evenly, that is roughly twenty billion dollars a year, for eight years. That is our math."),
("hero","And the Gates Foundation?"),
("doc","It gets nothing from his estate. In 2024, he wrote: The Gates Foundation has no money coming after my death.\n\nBack in 2010, he signed the Giving Pledge and promised ninety-nine percent of his wealth. He has already given away more than sixty billion dollars.\n\nAt Berkshire, his son Howard is now chairman. Greg Abel, who worked with him for twenty-seven years, is the CEO."),
("doc","A fortune of about one hundred fifty-eight billion dollars. A thirty-one thousand dollar house. A three dollar breakfast.\n\nNinety-nine percent was promised away long ago. Now three siblings, all past retirement age, have until 2034 to see it through.\n\nWhich Buffett lesson would you actually use? Tell us in the comments."),
("hero","Follow the money. Subscribe for a new money story every Tuesday and Saturday. See you next Saturday."),
]
json.dump([list(s) for s in S], open('segments.json','w'), indent=1)
txt = "\n\n".join(("CHIP: " if w=="hero" else "")+t for w,t in S)
open('script.txt','w').write(txt+"\n")
print(sum(len(t) for _,t in S), 'chars;', len(" ".join(t for _,t in S).split()), 'words')
