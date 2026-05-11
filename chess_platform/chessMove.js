const piece = document.querySelectorAll(".cell");

let selectFig = null;

let moves = [];


let board = [
    ["br","bh","be","bq","bk","be","bh","br"],
    ["bp","bp","bp","bp","bp","bp","bp","bp"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["wp","wp","wp","wp","wp","wp","wp","wp"],
    ["wr","wh","we","wk","wq","we","wh","wr"],
]

const fig = {
    br:"♜",
    bh:"♞",
    be:"♝",
    bq:"♛",
    bk:"♚",
    bp:"♟",

    wr:"♖",
    wh:"♘",
    we:"♗",
    wk:"♔",
    wq:"♕",
    wp:"♙",

}

function drawChess (){
    for(let cell of piece){
         cell.textContent = "";

        cell.classList.remove("selected");
        cell.classList.remove("move");

    }


    for(let cell of piece){
        let x = Number(cell.dataset.x);
        let y = Number(cell.dataset.y);

        let poss = board[y][x]

        if(poss != ""){
            cell.textContent = fig[poss]
        }



    

        if(selectFig){
            if(selectFig.x==x && selectFig.y== y){
                cell.classList.add("selected");

            }
        }
    

        for(let move of moves){
            if(move.x == x && move.y == y){
                cell.classList.add("move");
            }
        }
    }
}



for(let cell of piece){
    cell.onclick = function(){

        let x = Number(cell.dataset.x);
        let y = Number(cell.dataset.y);

        clickCell(x,y);

    };
}


function clickCell(x,y){
    for(let move of moves){
        if(move.x == x && move.y == y){
            board[y][x] = board[selectFig.y][selectFig.x];
            board[selectFig.y][selectFig.x] = "";

            selectFig = null;
            moves = [];
            drawChess();
            return;
        }
    }

    if(board[y][x] != ""){
        selectFig = {
            x:x,
            y:y

        }
        moves = getMoves(board[y][x],x,y);

        

    }else{
        selectFig = null;
        moves = [];

    }
    drawChess();
}

function getMoves(poss,x,y){
    let possibleMoves = [];

    let color = poss[0];
    let type = poss[1];

    if(type == "p"){
        let direction;

        if(color=="w"){
            direction = -1;
        }
        else{
            direction = 1;
        }
    

        if(insideBoard(x,y+direction)){
            if(board[y+direction][x] == ""){
                possibleMoves.push({

                    x:x,
                    y:y+direction

                })
            }
        }
        
        if(color == "w" && y == 6){
            if(board[5][x]=="" && board[4][x]== ""){
                possibleMoves.push({
                    x:x,
                    y:4
                }) 
            }
        }


        if(color=="b" && y==1){
            if(board[2][x]=="" && board[3][x]==""){
                possibleMoves.push({
                    x:x,
                    y:3
                });

            }
        }

        let attackX = [x-1,x+1];
        for(let nx of attackX){
            let ny = y+direction;
            if(insideBoard(nx,ny)){
                if(board[ny][nx]!= ""){
                    if(board[ny][nx][0]!=color){
                        possibleMoves.push({
                            x:nx,
                            y:ny
                        })
                    }
                }
            }
        }

    }


    if(type == "r"){
        lineMoves(
            possibleMoves,
            x,
            y,
            color,
            [
                [1,0],
                [-1,0],
                [0,1],
                [0,-1],
            ]
        );
    }


    if(type == "e"){lineMoves(
            possibleMoves,
            x,
            y,
            color,
            [
                [1,1],
                [-1,1],
                [1,-1],
                [-1,-1]
            ]
        );

    }



    if(type=="q"){

        lineMoves(
            possibleMoves,
            x,
            y,
            color,
            [
                [1,0],
                [-1,0],
                [0,1],
                [0,-1],

                [1,1],
                [-1,1],
                [1,-1],
                [-1,-1]
            ]
        );

    }

    if(type=="h"){

        let knightMoves = [

            [1,2],
            [2,1],

            [-1,2],
            [-2,1],

            [1,-2],
            [2,-1],

            [-1,-2],
            [-2,-1]

        ];

        for(let move of knightMoves){

            let nx = x + move[0];
            let ny = y + move[1];

            if(insideBoard(nx,ny)){

                if(
                    board[ny][nx]=="" ||
                    board[ny][nx][0]!=color
                ){

                    possibleMoves.push({
                        x:nx,
                        y:ny
                    });

                }

            }

        }

    }

     if(type=="k"){

        for(let dx=-1; dx<=1; dx++){

            for(let dy=-1; dy<=1; dy++){

                if(dx==0 && dy==0){
                    continue;
                }

                let nx = x+dx;
                let ny = y+dy;

                if(insideBoard(nx,ny)){

                    if(
                        board[ny][nx]=="" ||
                        board[ny][nx][0]!=color
                    ){

                        possibleMoves.push({
                            x:nx,
                            y:ny
                        });

                    }

                }

            }

        }

    }

    return possibleMoves;

}
function lineMoves(list,x,y,color,directions){

    for(let dir of directions){

        let dx = dir[0];
        let dy = dir[1];

        let nx = x + dx;
        let ny = y + dy;

        while(insideBoard(nx,ny)){

            if(board[ny][nx]==""){

                list.push({
                    x:nx,
                    y:ny
                });

            }
            else{

                if(board[ny][nx][0]!=color){

                    list.push({
                        x:nx,
                        y:ny
                    });

                }

                break;
            }

            nx += dx;
            ny += dy;

        }

    }

}



function insideBoard(x,y){

    return (
        x>=0 &&
        x<8 &&
        y>=0 &&
        y<8
    );

}



drawChess()

//Almost all logical concepts are taken from AI
//most of mechanics not avaible