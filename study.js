/* Student study guide: extracts verified against games.js at commit 2b199935dfc6dfb9eabbdd2f191cc89cb93a7ca8. */
const studyData={
  "maze": [
    {
      "title": "FIFO queues and graph traversal",
      "h": "H446 1.4.2(b–c), 2.2.1(e)",
      "g": "J277 2.1.1, 2.2.1, 2.2.3 (foundation; graph traversal is extension)",
      "ex": "The maze is an implicit graph: walkable squares are vertices and legal moves are edges. Breadth-first search processes the oldest pending position first, so it finds a shortest route when every move has equal cost. The visited set prevents repeated exploration. This is not Dijkstra or A*.",
      "code": "function route(p,target){let q=[[p,null]],seen=new Set([p.join()]);while(q.length){let [v,first]=q.shift();if(eq(v,target))return first||p;for(let d of Object.values(dirs)){let n=walk(v,d);if(!seen.has(n.join())){seen.add(n.join());q.push([n,first||n])}}}return p}",
      "q": "Why would replacing shift() with pop() change the search? Trace the queue for three adjacent squares.",
      "annotated": "function route(p,target) {\n  /* Create a FIFO queue; each entry stores a position and the first move. */\n  let q=[[p,null]],seen=new Set([p.join()]);\n  /* Keep searching while there are positions waiting to be explored. */\n  while(q.length) {\n    /* Dequeue the oldest entry (v is the current vertex). */\n    let [v,first]=q.shift();\n    /* When the target is found, return the first move on the shortest path. */\n    if(eq(v,target))return first||p;\n    /* Try each of the four directions. */\n    for(let d of Object.values(dirs)) {\n      /* Find the neighbouring square, respecting walls. */\n      let n=walk(v,d);\n      /* Only visit a square if it has not been explored before. */\n      if(!seen.has(n.join())) {\n        /* Mark it as visited before adding it to the queue. */\n        seen.add(n.join());\n        /* Enqueue the neighbour and remember the first step. */\n        q.push([n,first||n])\n      }\n    }\n  }\n  /* No route exists: stay in the current position. */\n  return p\n}"
    },
    {
      "title": "Boundary handling and modulo",
      "h": "H446 2.2.1",
      "g": "J277 2.2.1, 2.3.2",
      "ex": "The tunnel wraps the horizontal coordinate around the 15-column maze. Other moves are checked against the map before being accepted.",
      "code": "function walk(p,d){let q=[p[0]+d[0],p[1]+d[1]];if(q[1]===7)q[0]=(q[0]+15)%15;return S.map[q[1]]?.[q[0]]!==undefined&&S.map[q[1]][q[0]]!=='#'?q:p}",
      "q": "Predict the result when x is 0 and the player moves left in row 7.",
      "annotated": "function walk(p,d) {\n  /* Calculate the proposed position by adding the movement vector. */\n  let q=[p[0]+d[0],p[1]+d[1]];\n  /* In the tunnel row, use modulo to wrap x into the range 0–14. */\n  if(q[1]===7)q[0]=(q[0]+15)%15;\n  /* Check the destination exists and is not a wall; otherwise keep p. */\n  return S.map[q[1]]?.[q[0]]!==undefined&&S.map[q[1]][q[0]]!=='#'?q:p\n}"
    }
  ],
  "snake": [
    {
      "title": "Deque and collision detection",
      "h": "H446 1.4.2(a–c)",
      "g": "J277 2.2.1, 2.2.3",
      "ex": "The body is a list of coordinate pairs. A new head is inserted at the front with unshift(), and the oldest tail segment is removed with pop() unless food is eaten. This behaves like a double-ended queue with FIFO removal of body segments, not a stack. The collision condition checks walls and occupied squares.",
      "code": "tick.snake=()=>{S.d=S.next;let h=[S.body[0][0]+S.d[0],S.body[0][1]+S.d[1]],eat=eq(h,S.food);if(h.some(v=>v<0||v>=20)||(eat?S.body:S.body.slice(0,-1)).some(p=>eq(p,h)))return end();S.body.unshift(h);if(eat){score+=10;level=1+Math.floor(score/50);S.food=free(20,S.body);if(!S.food)return end('Board cleared!')}else S.body.pop();status()};",
      "q": "Trace the body after two moves without food and one move with food. Why is the departing tail excluded from collision checks?",
      "annotated": "tick.snake=()=> {\n  /* Apply the requested movement direction. */\n  S.d=S.next;\n  /* Calculate the new head position and check whether it contains food. */\n  let h=[S.body[0][0]+S.d[0],S.body[0][1]+S.d[1]],eat=eq(h,S.food);\n  /* Test the walls and body. If not eating, the tail will move away. */\n  if(h.some(v=>v<0||v>=20)||(eat?S.body:S.body.slice(0,-1)).some(p=>eq(p,h)))return end();\n  /* Insert the new head at the front of the deque. */\n  S.body.unshift(h);\n  /* Eating increases the score and keeps the old tail, growing the snake. */\n  if(eat) {\n    score+=10;\n    /* Increase the level after every 50 points. */\n    level=1+Math.floor(score/50);\n    /* Choose a free square for the next food item. */\n    S.food=free(20,S.body);\n    /* If no free square remains, the player has won. */\n    if(!S.food)return end('Board cleared!')\n  }\n  /* Otherwise remove the oldest segment from the back of the deque. */\n  else S.body.pop();\n  /* Refresh the score display. */\n  status()\n};"
    }
  ],
  "blocks": [
    {
      "title": "Two-dimensional arrays and validation",
      "h": "H446 1.4.2(a), 2.2.1",
      "g": "J277 2.2.3, 2.3.1",
      "ex": "Each row of the board is an array. A candidate piece is accepted only if every occupied cell is inside the grid and its destination is empty. The Boolean expression uses short-circuit evaluation to avoid indexing outside the board.",
      "code": "function fits(p,x,y){return p.every((r,j)=>r.every((v,i)=>!v||(x+i>=0&&x+i<10&&y+j>=0&&y+j<20&&!S.b[y+j][x+i])))}",
      "q": "What happens if x+i equals 10? Give a boundary test.",
      "annotated": "function fits(p,x,y) {\n  /* Check every row and every cell of the proposed piece. */\n  return p.every((r,j)=>r.every((v,i)=>\n  /* An empty piece cell does not need collision checks. */\n  !v||(\n  /* For a solid cell, check the column and row boundaries. */\n  x+i>=0&&x+i<10&&y+j>=0&&y+j<20&&\n  /* The destination on the two-dimensional board must be empty. */\n  !S.b[y+j][x+i])))\n}"
    },
    {
      "title": "Iteration and row removal",
      "h": "H446 1.4.2(c), 2.2.1",
      "g": "J277 2.2.1, 2.2.3",
      "ex": "Full rows are filtered out and empty rows inserted at the top. A score table maps the number of cleared rows to points.",
      "code": "function drop(){if(fits(S.shape,S.x,S.y+1)){S.y++;return}S.shape.forEach((r,j)=>r.forEach((v,i)=>{if(v)S.b[S.y+j][S.x+i]=S.c}));let before=S.b.length;S.b=S.b.filter(r=>!r.every(Boolean));let n=before-S.b.length;while(S.b.length<20)S.b.unshift(Array(10).fill(0));score+=([0,100,300,500,800][n]||0)*level;S.lines+=n;level=1+Math.floor(S.lines/10);if(n)sound('level');spawn();status()}",
      "q": "Calculate the score for three cleared rows at level 2.",
      "annotated": "function drop() {\n  /* If the piece can move down one row, move it and finish this update. */\n  if(fits(S.shape,S.x,S.y+1)) {\n    S.y++;\n    return\n  }\n  /* Otherwise copy the occupied piece cells into the board array. */\n  S.shape.forEach((r,j)=>r.forEach((v,i)=> {\n    if(v)S.b[S.y+j][S.x+i]=S.c\n  }));\n  /* Record the number of rows before removing completed rows. */\n  let before=S.b.length;\n  /* Keep only rows that are not completely filled. */\n  S.b=S.b.filter(r=>!r.every(Boolean));\n  /* Calculate how many rows were removed. */\n  let n=before-S.b.length;\n  /* Insert empty rows at the top until the board is 20 rows high. */\n  while(S.b.length<20)S.b.unshift(Array(10).fill(0));\n  /* Look up the points for the number of cleared rows and multiply by level. */\n  score+=([0,100,300,500,800][n]||0)*level;\n  /* Update the total lines and calculate the new difficulty level. */\n  S.lines+=n;\n  level=1+Math.floor(S.lines/10);\n  if(n)sound('level');\n  /* Create the next falling piece. */\n  spawn();\n  status()\n}"
    }
  ],
  "aliens": [
    {
      "title": "Linear search and dynamic lists",
      "h": "H446 1.4.2(a,c), 2.3",
      "g": "J277 2.1.3, 2.2.3",
      "ex": "findIndex scans shield cells until it finds a collision. The function returns false if no cell matches. filter then constructs a list excluding nearby damaged cells. These are JavaScript library operations, not a hand-written search loop.",
      "code": "function hitShield(b){let i=S.shields.findIndex(p=>Math.abs(p.x+3-b.x)<5&&Math.abs(p.y+3-b.y)<8);if(i<0)return false;let hit=S.shields[i];S.shields=S.shields.filter(p=>Math.abs(p.x-hit.x)>6||Math.abs(p.y-hit.y)>6);return true}",
      "q": "Why is a linear search suitable for this small, unsorted collection?",
      "annotated": "function hitShield(b) {\n  /* Search shield cells for the first one overlapping the bullet. */\n  let i=S.shields.findIndex(p=>Math.abs(p.x+3-b.x)<5&&Math.abs(p.y+3-b.y)<8);\n  /* findIndex returns -1 if no matching cell exists. */\n  if(i<0)return false;\n  /* Retrieve the cell that was struck. */\n  let hit=S.shields[i];\n  /* Keep only shield cells outside the damaged area. */\n  S.shields=S.shields.filter(p=>Math.abs(p.x-hit.x)>6||Math.abs(p.y-hit.y)>6);\n  /* Report a collision so the bullet can be removed. */\n  return true\n}"
    },
    {
      "title": "Records, random numbers and iteration",
      "h": "H446 1.4.2(a), 2.2.1",
      "g": "J277 2.2.1, 2.2.3",
      "ex": "Enemy records store positions and row numbers. Nested loops create the formation, while random numbers set the UFO arrival delay.",
      "code": "function wave(){S.enemies=[];for(let y=0;y<4;y++)for(let x=0;x<8;x++)S.enemies.push({x:45+x*49,y:72+y*35,row:y});S.dir=1;S.shots=[];S.bombs=[];S.cool=0;S.ufo=null;S.ufoWait=500+rand(200);S.fx=[];S.age=0;S.shields=Array.from({length:4},(_,i)=>Array.from({length:6},(_,j)=>Array.from({length:9},(_,k)=>!(j>3&&k>2&&k<6)?{x:44+i*110+k*6,y:366+j*6}:null)).flat().filter(Boolean)).flat()}",
      "q": "How many enemy records are created? What is the range of the initial UFO wait?",
      "annotated": "function wave() {\n  /* Start with an empty list of enemies. */\n  S.enemies=[];\n  /* Use nested loops to create four rows of eight enemy records. */\n  for(let y=0;y<4;y++)for(let x=0;x<8;x++)S.enemies.push( {\n    x:45+x*49,y:72+y*35,row:y\n  });\n  /* Reset movement direction and projectile lists. */\n  S.dir=1;\n  S.shots=[];\n  S.bombs=[];\n  S.cool=0;\n  S.ufo=null;\n  /* Choose a random UFO delay of 500–699 game ticks. */\n  S.ufoWait=500+rand(200);\n  /* Clear effects and reset the animation timer. */\n  S.fx=[];\n  S.age=0;\n  /* Build four shields from grids of small cells; omit the lower central opening. */\n  S.shields=Array.from( {\n    length:4\n  },(_,i)=>Array.from( {\n    length:6\n  },(_,j)=>Array.from( {\n    length:9\n  },(_,k)=>!(j>3&&k>2&&k<6)? {\n    x:44+i*110+k*6,y:366+j*6\n  }\n  :null)).flat().filter(Boolean)).flat()\n}"
    }
  ],
  "pong": [
    {
      "title": "Selection, arithmetic and Boolean logic",
      "h": "H446 2.2.1, 1.4.3",
      "g": "J277 2.2.1, 2.4.1",
      "ex": "The ball position is updated using velocity. A wall collision reverses vertical velocity. Paddle collision combines direction, horizontal distance and vertical overlap. The computer paddle follows the ball with a capped speed.",
      "code": "tick.pong=()=>{if(keys.has('ArrowUp'))S.a-=6;if(keys.has('ArrowDown'))S.a+=6;if(mode){if(keys.has('w'))S.b-=6;if(keys.has('s'))S.b+=6}else S.b+=Math.max(-3.1,Math.min(3.1,S.ball.y-S.b-40));S.a=Math.max(0,Math.min(400,S.a));S.b=Math.max(0,Math.min(400,S.b));let b=S.ball;b.x+=b.vx;b.y+=b.vy;if(b.y<8||b.y>472){b.y=Math.max(8,Math.min(472,b.y));b.vy*=-1}for(let [x,y,dir] of [[24,S.a,1],[456,S.b,-1]])if(b.vx*dir<0&&Math.abs(b.x-x)<13&&b.y>=y-8&&b.y<=y+88){b.x=x+dir*13;sound('bounce');b.vx=dir*Math.min(11,Math.abs(b.vx)+.35);b.vy=(b.y-y-40)/9}if(b.x<0||b.x>480){let i=b.x>480?0:1;S.points[i]++;score=S.points[0];if(S.points[i]>=7)return end(i?'Right player wins!':'Left player wins!');serve(i?1:-1)}status(S.points.join(' : '))};",
      "q": "If vertical velocity is -3 before a wall bounce, what is it afterwards? Why cap the computer paddle speed?",
      "annotated": "tick.pong=()=> {\n  /* Move the left paddle using the arrow keys. */\n  if(keys.has('ArrowUp'))S.a-=6;\n  if(keys.has('ArrowDown'))S.a+=6;\n  /* In two-player mode, read the right player's controls. */\n  if(mode) {\n    if(keys.has('w'))S.b-=6;\n    if(keys.has('s'))S.b+=6\n  }\n  /* Otherwise the computer follows the ball at a limited speed. */\n  else S.b+=Math.max(-3.1,Math.min(3.1,S.ball.y-S.b-40));\n  /* Clamp both paddle positions to the screen boundaries. */\n  S.a=Math.max(0,Math.min(400,S.a));\n  S.b=Math.max(0,Math.min(400,S.b));\n  /* Get the ball record and update its position using velocity. */\n  let b=S.ball;\n  b.x+=b.vx;\n  b.y+=b.vy;\n  /* A top or bottom wall collision reverses vertical velocity. */\n  if(b.y<8||b.y>472) {\n    b.y=Math.max(8,Math.min(472,b.y));\n    b.vy*=-1\n  }\n  /* Test both paddles using direction, distance and overlap. */\n  for(let [x,y,dir] of [[24,S.a,1],[456,S.b,-1]])if(b.vx*dir<0&&Math.abs(b.x-x)<13&&b.y>=y-8&&b.y<=y+88) {\n    /* Move the ball clear of the paddle to avoid repeated collisions. */\n    b.x=x+dir*13;\n    sound('bounce');\n    /* Reverse horizontal direction and increase speed, up to a maximum. */\n    b.vx=dir*Math.min(11,Math.abs(b.vx)+.35);\n    /* Change the bounce angle according to where the ball hit the paddle. */\n    b.vy=(b.y-y-40)/9\n  }\n  /* If the ball leaves either side, award a point to the opponent. */\n  if(b.x<0||b.x>480) {\n    let i=b.x>480?0:1;\n    S.points[i]++;\n    score=S.points[0];\n    /* End the match when a player reaches seven points. */\n    if(S.points[i]>=7)return end(i?'Right player wins!':'Left player wins!');\n    /* Restart the ball towards the appropriate side. */\n    serve(i?1:-1)\n  }\n  status(S.points.join(' : '))\n};"
    }
  ],
  "mines": [
    {
      "title": "Recursion and base cases",
      "h": "H446 2.2.1(b)",
      "g": "J277 2.2.1, 2.2.3 (recursion is A-level extension)",
      "ex": "Revealing an empty square calls reveal again for its neighbours. Already opened or flagged squares immediately return, preventing repeated recursion. Marking a square open before recursive calls is essential.",
      "code": "function reveal(x,y){if(S.open[y][x]||S.flags[y][x])return;S.open[y][x]=true;if(S.b[y][x]===-1){end('Mine hit');return}score++;if(S.b[y][x]===0)neighbours(x,y).forEach(([a,b])=>reveal(a,b))}",
      "q": "What would happen if the open flag were set after the recursive calls?",
      "annotated": "function reveal(x,y) {\n  /* Base case: stop if this square is already open or flagged. */\n  if(S.open[y][x]||S.flags[y][x])return;\n  /* Mark the square before making any recursive calls. */\n  S.open[y][x]=true;\n  /* Base case: revealing a mine ends the game. */\n  if(S.b[y][x]===-1) {\n    end('Mine hit');\n    return\n  }\n  /* Count this newly revealed safe square. */\n  score++;\n  /* Recursive case: an empty square reveals each neighbouring square. */\n  if(S.b[y][x]===0)neighbours(x,y).forEach(([a,b])=>reveal(a,b))\n}"
    }
  ],
  "merge": [
    {
      "title": "Array processing and selection",
      "h": "H446 1.4.2(a,c), 2.2.1",
      "g": "J277 2.2.1, 2.2.3",
      "ex": "The game reads a row or column in movement order, removes zero values, then merges adjacent equal values. Incrementing j after a merge prevents a tile being merged twice in the same move. This is not merge sort.",
      "code": "key.merge=k=>{if(!dirs[k])return;let before=JSON.stringify(S.b);for(let i=0;i<4;i++){let coords=Array.from({length:4},(_,j)=>k==='ArrowLeft'?[j,i]:k==='ArrowRight'?[3-j,i]:k==='ArrowUp'?[i,j]:[i,3-j]);let a=coords.map(([x,y])=>S.b[y][x]).filter(Boolean),b=[];for(let j=0;j<a.length;j++){if(a[j]===a[j+1]){b.push(a[j]*2);score+=a[j]*2;j++}else b.push(a[j])}coords.forEach(([x,y],j)=>S.b[y][x]=b[j]||0)}if(before!==JSON.stringify(S.b))addTile();let max=Math.max(...S.b.flat());level=Math.max(1,Math.log2(max)-1);if(max>=2048&&!S.won){S.won=true;status('2048 reached! Keep going')}else status();if(S.b.every(r=>r.every(Boolean))&&!S.b.some((r,y)=>r.some((v,x)=>v===r[x+1]||v===S.b[y+1]?.[x])))end('No moves left')};",
      "q": "Trace a left move on [2,2,2,2] before the random new tile is added.",
      "annotated": "key.merge=k=> {\n  /* Ignore keys that are not movement directions. */\n  if(!dirs[k])return;\n  /* Save the board as a string to detect whether the move changes it. */\n  let before=JSON.stringify(S.b);\n  /* Process each of the four rows or columns. */\n  for(let i=0;i<4;i++) {\n    /* Generate coordinates in the order determined by the arrow key. */\n    let coords=Array.from( {\n      length:4\n    },(_,j)=>k==='ArrowLeft'?[j,i]:k==='ArrowRight'?[3-j,i]:k==='ArrowUp'?[i,j]:[i,3-j]);\n    /* Read tiles, remove zeros and prepare an empty output list. */\n    let a=coords.map(([x,y])=>S.b[y][x]).filter(Boolean),b=[];\n    /* Visit each remaining tile in movement order. */\n    for(let j=0;j<a.length;j++) {\n      /* Merge adjacent equal tiles, award points and skip the second tile. */\n      if(a[j]===a[j+1]) {\n        b.push(a[j]*2);\n        score+=a[j]*2;\n        j++\n      }\n      /* Keep unmatched tiles unchanged. */\n      else b.push(a[j])\n    }\n    /* Write the result back to the board, filling spare spaces with zero. */\n    coords.forEach(([x,y],j)=>S.b[y][x]=b[j]||0)\n  }\n  /* Add a random tile only if the board changed. */\n  if(before!==JSON.stringify(S.b))addTile();\n  /* Find the highest tile and calculate the level. */\n  let max=Math.max(...S.b.flat());\n  level=Math.max(1,Math.log2(max)-1);\n  /* Recognise the first achievement of 2048 without stopping play. */\n  if(max>=2048&&!S.won) {\n    S.won=true;\n    status('2048 reached! Keep going')\n  }\n  else status();\n  /* End the game only when the board is full and no adjacent tiles match. */\n  if(S.b.every(r=>r.every(Boolean))&&!S.b.some((r,y)=>r.some((v,x)=>v===r[x+1]||v===S.b[y+1]?.[x])))end('No moves left')\n};"
    }
  ],
  "four": [
    {
      "title": "Linear scan and sentinel return value",
      "h": "H446 1.4.2(a), 2.3",
      "g": "J277 2.1.3, 2.2.1, 2.2.3",
      "ex": "slot searches a column from the bottom upwards. It returns the index of the first empty cell, or -1 if the column is full.",
      "code": "function slot(x){for(let y=5;y>=0;y--)if(!S.b[y][x])return y;return -1}",
      "q": "What is returned for an empty column? What is returned for a full one?",
      "annotated": "function slot(x) {\n  /* Search the chosen column from the bottom row upwards. */\n  for(let y=5;y>=0;y--)\n  /* Return the first empty row so the disc falls as far as possible. */\n  if(!S.b[y][x])return y;\n  /* Sentinel value: the column is full. */\n  return -1\n}"
    },
    {
      "title": "Heuristic search and simulation",
      "h": "H446 2.1, 2.2.1",
      "g": "J277 2.1.1, 2.2.1, 2.2.3",
      "ex": "The computer temporarily places a disc to test winning moves and blocking moves, then restores the board. It prefers the centre when no immediate tactic exists. This is a limited heuristic, not minimax.",
      "code": "function ai4(){let choices=[3,2,4,1,5,0,6].filter(x=>slot(x)>=0);for(let v of [2,1])for(let x of choices){let y=slot(x);S.b[y][x]=v;let w=win4(x,y,v).length;S.b[y][x]=0;if(w)return x}return choices[rand(Math.min(3,choices.length))]}",
      "q": "Why must the temporary disc be removed before testing the next move?",
      "annotated": "function ai4() {\n  /* Order legal columns by preference, starting near the centre. */\n  let choices=[3,2,4,1,5,0,6].filter(x=>slot(x)>=0);\n  /* Test the computer's winning moves first, then the opponent's. */\n  for(let v of [2,1])for(let x of choices) {\n    /* Find where a trial disc would land. */\n    let y=slot(x);\n    /* Temporarily place the trial disc on the board. */\n    S.b[y][x]=v;\n    /* Check whether this move forms a winning line. */\n    let w=win4(x,y,v).length;\n    /* Undo the trial move to restore the real game state. */\n    S.b[y][x]=0;\n    /* Choose a winning move or block an opponent's immediate win. */\n    if(w)return x\n  }\n  /* Otherwise choose randomly from up to three preferred legal columns. */\n  return choices[rand(Math.min(3,choices.length))]\n}"
    }
  ],
  "road": [
    {
      "title": "Records, iteration and randomisation",
      "h": "H446 1.4.2(a), 2.2.1",
      "g": "J277 2.2.1, 2.2.3",
      "ex": "Cars and logs are stored as lists of records containing their position, direction and speed. Nested loops initialise the lanes; modulo alternates directions.",
      "code": "function roads(){S={p:[5*48+24,9],cars:[],logs:[],homes:[],lives:S.lives??3,time:2400,bestRow:9};for(let y=6;y<=8;y++)for(let j=0;j<2;j++)S.cars.push({y,x:j*240+rand(100),dir:y%2?1:-1,speed:1.2+(y%3)*.6+level*.25});for(let y=1;y<=4;y++)for(let j=0;j<3;j++)S.logs.push({y,x:j*180+rand(45),dir:y%2?1:-1,speed:.65+(y%3)*.35+level*.13,w:y%2?114:132})}",
      "q": "How many cars and logs are created at the beginning of each level?",
      "annotated": "function roads() {\n  /* Initialise the frog position, obstacle lists, homes, lives and timer. */\n  S= {\n    p:[5*48+24,9],cars:[],logs:[],homes:[],lives:S.lives??3,time:2400,bestRow:9\n  };\n  /* Create two cars per road lane, with random starting offsets. */\n  for(let y=6;y<=8;y++)for(let j=0;j<2;j++)S.cars.push( {\n    y,x:j*240+rand(100),dir:y%2?1:-1,speed:1.2+(y%3)*.6+level*.25\n  });\n  /* Create three logs per river lane. Modulo alternates movement direction. */\n  for(let y=1;y<=4;y++)for(let j=0;j<3;j++)S.logs.push( {\n    y,x:j*180+rand(45),dir:y%2?1:-1,speed:.65+(y%3)*.35+level*.13,w:y%2?114:132\n  })\n}"
    },
    {
      "title": "Compound conditions and collision detection",
      "h": "H446 2.2.1, 1.4.3",
      "g": "J277 2.2.1, 2.4.1",
      "ex": "Every update moves the obstacles. A frog in the river must overlap a log and is carried by that log's velocity. A timer, collision or falling off the edge can cost a life.",
      "code": "tick.road=()=>{if(--S.time<=0){roadDeath();if(!running)return}for(let c of [...S.cars,...S.logs]){c.x+=c.dir*c.speed;let m=c.w||60;if(c.x>480+m)c.x=-m;if(c.x< -m)c.x=480+m}let [x,y]=S.p;if(S.cars.some(c=>c.y===y&&Math.abs(c.x-x)<38))roadDeath();else if(y>=1&&y<=4){let log=S.logs.find(c=>c.y===y&&Math.abs(c.x-x)<c.w/2-6);if(!log)roadDeath();else{S.p[0]+=log.dir*log.speed;if(S.p[0]<12||S.p[0]>468)roadDeath()}}if(running)status('Lives '+S.lives+' • Homes '+S.homes.length+'/5 • Time '+Math.ceil(S.time/60))};",
      "q": "Identify two conditions that cause the frog to lose a life.",
      "annotated": "tick.road=()=> {\n  /* Decrease the timer and lose a life if time runs out. */\n  if(--S.time<=0) {\n    roadDeath();\n    if(!running)return\n  }\n  /* Combine the car and log lists and update each obstacle. */\n  for(let c of [...S.cars,...S.logs]) {\n    /* Calculate the next horizontal position using direction and speed. */\n    c.x+=c.dir*c.speed;\n    /* Use the log width or a default margin for wrapping. */\n    let m=c.w||60;\n    /* Wrap obstacles around when they leave the screen. */\n    if(c.x>480+m)c.x=-m;\n    if(c.x< -m)c.x=480+m\n  }\n  /* Retrieve the frog's current coordinates. */\n  let [x,y]=S.p;\n  /* Lose a life if a car occupies the same lane and overlaps the frog. */\n  if(S.cars.some(c=>c.y===y&&Math.abs(c.x-x)<38))roadDeath();\n  /* If the frog is in a river lane, it must be standing on a log. */\n  else if(y>=1&&y<=4) {\n    /* Find a log in the same lane whose surface overlaps the frog. */\n    let log=S.logs.find(c=>c.y===y&&Math.abs(c.x-x)<c.w/2-6);\n    /* Without a supporting log, the frog falls into the water. */\n    if(!log)roadDeath();\n    else {\n      /* Carry the frog along at the log's speed. */\n      S.p[0]+=log.dir*log.speed;\n      /* Lose a life if the frog is carried off the screen. */\n      if(S.p[0]<12||S.p[0]>468)roadDeath()\n    }\n  }\n  /* Display the remaining lives, homes and time. */\n  if(running)status('Lives '+S.lives+' • Homes '+S.homes.length+'/5 • Time '+Math.ceil(S.time/60))\n};"
    }
  ]
};

(function(){
const params=new URLSearchParams(location.search),id=params.get('game'),rows=studyData[id];
if(!rows)return;
const details=document.getElementById('learn').closest('details');
details.classList.add('study');details.querySelector('summary').textContent='Behind the game | Computer Science study guide';
const section=document.createElement('section');section.className='study-content';
function add(parent,tag,text,cls){const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;parent.append(el);return el}
add(section,'p','Explore the real JavaScript that powers this game. The extracts below are from games.js, with explanatory comments and formatting added; they rely on other functions and game state, so are not standalone programs.','study-intro');
for(const row of rows){const card=document.createElement('article');card.className='study-card';section.append(card);add(card,'h3',row.title);add(card,'p',row.h,'alevel');add(card,'p',row.g,'gcse');add(card,'p',row.ex);const pre=document.createElement('pre');const code=document.createElement('code');code.textContent=row.annotated;pre.append(code);card.append(pre);const copy=add(card,'button','Copy code');copy.type='button';copy.onclick=async()=>{try{await navigator.clipboard.writeText(row.annotated);copy.textContent='Copied'}catch{copy.textContent='Select the code to copy'}};add(card,'h4','Check your understanding');add(card,'p',row.q)}
const links=document.createElement('p');for(const [name,url] of [['OCR H446 specification','https://www.ocr.org.uk/qualifications/as-and-a-level/computer-science-h046-h446-from-2015/'],['OCR J277 specification','https://www.ocr.org.uk/qualifications/gcse/computer-science-j277-from-2020/'],['Actual game source','https://github.com/kingsnortongirls/gamehub/blob/main/games.js']]){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=name;links.append(a,document.createTextNode('  ·  '))}section.append(links);details.append(section);
})();