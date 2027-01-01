import re
def ed(f,rs):
    s=open(f).read()
    for a,b in rs:
        assert s.count(a)==1,(f,s.count(a),a[:80]);s=s.replace(a,b)
    open(f,'w').write(s)
s=open('src/data/mockData.ts').read();i=s.index("    title: 'Fog City Roasters',");a=s.index("    image: '/images/portfolio/fog-city-roasters.jpg',",i);e="highlights: ['Custom wordmark', 'Packaging line', 'Promotional photography']";z=s.index(e,a)+len(e)
s=s[:a]+"""    image: '/images/portfolio/fog-city-card.jpg',
    gallery: [
      { src: '/images/portfolio/fog-city-card.jpg', caption: 'The logo: a bridge, a low sun and fog rising out of a coffee cup, layered like cut paper' },
      { src: '/images/portfolio/fog-city-logo-set.jpg', caption: 'One logo for every job: full color, one color, light, dark and a small icon' },
      { src: '/images/portfolio/fog-city-bags.jpg', caption: 'Three roasts, three colors, one family of bags' },
      { src: '/images/portfolio/fog-city-mug.jpg', caption: 'The brand on a mug and on black bags' },
      { src: '/images/portfolio/fog-city-merch.jpg', caption: 'The merch page: hats, hoodies, T-shirts, mugs, cups and koozies, in any color with any version of the logo' },
      { src: '/images/portfolio/fog-city-film.jpg', caption: 'The website opens above the fog' },
      { src: '/images/portfolio/fog-city-pour.jpg', caption: 'Scrolling makes the cup: beans, espresso, milk' },
      { src: '/images/portfolio/fog-city-cup.jpg', caption: 'Pick a drink and watch the cup fill' },
    ],
    summary: 'A full brand for a coffee roaster, from the logo to the website. The logo puts a bridge inside a coffee cup, and it works on a sign, a receipt or a phone icon. It carries onto coffee bags, a full line of merchandise and a website where scrolling makes the coffee. Customers can order a cup, or pick a hat or hoodie and choose the color and logo. It is a demonstration, so nothing is for sale.',
    highlights: ['Logo that works at any size', 'Coffee bags and merchandise', 'Website you can order from']"""+s[z:]
s=s.replace("""  // Fog City Roasters is the studio's brand-identity work: the wordmark and
  // the packaging line. It replaced a rendered stationery scene on 2 Oct.
  logoDesign: '/images/portfolio/fog-city-roasters.jpg',""","""  // Fog City Roasters is the studio's brand-identity work: the cut-paper logo
  // and the coffee bags (redone 1 Jan 2027).
  logoDesign: '/images/portfolio/fog-city-card.jpg',""");assert 'fog-city-roasters' not in s;open('src/data/mockData.ts','w').write(s)
ed('index.html',[('Fog City Roasters: Coffee Brand Identity','Fog City Roasters: Coffee Logo, Bags and Website')])
ed('tools/brand-demos.mjs',[("new Set(['big-boy-subs', 'outburst'])","new Set(['big-boy-subs', 'outburst', 'fog-city'])"),("Outburst is one hand-written page too: it sizes\n * its scrolling film around the bar.","Outburst and Fog City are hand-written pages too: they size\n * their scrolling film around the bar."),("  'fog-city': 'Fog City Roasters — coffee brand site',\n","")])
s=open('docs/DEMOS-BUILD-NOTES.txt').read();s=re.sub(r"  /demos/fog-city/ .*\n","  /demos/fog-city/       -> one hand-written page (index.html, style.css, app.js, f/ film and logo pictures, i/ pictures, fonts/), new on 1 Jan 2027. Its source is in all-in-1-events-2, system/fog-city/page (python3 mkapp.py live writes this folder). It carries its own Meridian bar (--bar in style.css), so brand-demos.mjs leaves it alone. fog-city/ in this repo is the OLDER site, kept as source only.\n",s,1);open('docs/DEMOS-BUILD-NOTES.txt','w').write(s)
