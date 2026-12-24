P=dict(index='Home',teams='Teams',team='Team',circuit='Prep Hoops Circuit',players='Players Board',player='Sample Player',alumni='Alumni',schedule='Schedule',tryouts='Tryouts',register='Register',training='Tuesday Training',coaches='Coaches and About',sponsors='Sponsors',store='Team Store',photos='Photos',news='News',contact='Contact')
D='Sooner Elite Basketball Club in Yukon, Oklahoma. Boys and girls teams from 11U to 17U, tryouts, Tuesday night skills training and the Prep Hoops Circuit.'
for k,t in P.items():
    ti='Sooner Elite Basketball Club | Yukon, Oklahoma' if k=='index' else t+' | Sooner Elite Basketball Club'
    open(f'../{k}.html','w').write(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>{ti}</title>
<meta name="description" content="{D}">
<meta name="theme-color" content="#0a0a0c">
<meta property="og:title" content="{ti}">
<meta property="og:description" content="{D}">
<meta property="og:image" content="img/icon.png">
<link rel="icon" href="img/icon.png">
<link rel="apple-touch-icon" href="img/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jockey+One&family=Albert+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/site.css?v=1">
</head>
<body data-page="{k}">
<div id="app"></div>
<noscript><p style="padding:24px">Sooner Elite Basketball Club. Please turn on JavaScript to view this site.</p></noscript>
<script src="js/data.js?v=1"></script>
<script src="js/site.js?v=1"></script>
</body>
</html>
''')
