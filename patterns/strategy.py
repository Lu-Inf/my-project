import heapq
GRAPH={'Almaty':{'Taraz':(500,7),'Balkhash':(640,8),'Astana':(1250,15)},'Taraz':{'Shymkent':(170,3)},'Shymkent':{'Astana':(1450,18)},'Balkhash':{'Astana':(610,6)}}
for a, edges in list(GRAPH.items()):
    for b,v in list(edges.items()): GRAPH.setdefault(b,{})[a]=v
class Shortest:
    index=0
class Fastest:
    index=1
class RoutePlanner:
    def __init__(self,strategy): self.strategy=strategy
    def plan(self,start,end):
        if start not in GRAPH or end not in GRAPH or start==end: raise ValueError('Choose two different cities')
        queue=[(0,start,[start],0,0)]; seen=set()
        while queue:
            cost,node,path,km,h=heapq.heappop(queue)
            if node in seen: continue
            if node==end: return ' → '.join(path),km,h
            seen.add(node)
            for nxt,(d,t) in GRAPH[node].items():
                if nxt not in seen: heapq.heappush(queue,(cost+(d,t)[self.strategy.index],nxt,path+[nxt],km+d,h+t))
        raise ValueError('No route')
