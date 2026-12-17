# Put tools/page.js between the // <<PAGE>> markers in index.html
L=open('index.html').read().split('\n'); pg=open('tools/page.js').read().rstrip('\n').split('\n')
a=L.index('// <<PAGE>>'); b=L.index('// <</PAGE>>'); L[a+1:b]=pg
open('index.html','w').write('\n'.join(L)); print('page lines',len(pg))
