const boardElement = document.getElementById('chessboard');
const statusElement = document.getElementById('gameStatus');
const resetButton = document.getElementById('resetButton');
const menuButton = document.getElementById('menuButton');
const modeMenu = document.getElementById('modeMenu');
const levelMenu = document.getElementById('levelMenu');
const backToModesButton = document.getElementById('backToModesButton');
const gamePlay = document.getElementById('gamePlay');
const singlePlayerButton = document.getElementById('singlePlayerButton');
const multiplayerButton = document.getElementById('multiplayerButton');
const levelButtons = document.querySelectorAll('.level-button');
const resignButton = document.getElementById('resignButton');
const moveHistoryElement = document.getElementById('moveHistory');
const whiteCapturedElement = document.getElementById('whiteCaptured');
const blackCapturedElement = document.getElementById('blackCaptured');
const winOverlay = document.getElementById('winOverlay');
const winDescription = document.getElementById('winDescription');
const winDismissButton = document.getElementById('winDismissButton');
const winMenuButton = document.getElementById('winMenuButton');
const pieceSymbols = {
  K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟'
};
const files = 'abcdefgh';

let board;
let turn;
let selectedSquare;
let selectedMoves = [];
let enPassantTarget;
let castlingRights;
let lastMove;
let gameOver;
let gameMode = null;
let aiLevel = 'medium';
let aiThinking = false;
let aiTimer = null;
let moveHistory = [];
let whiteCaptured = [];
let blackCaptured = [];

function resetGame() {
  if (aiTimer) clearTimeout(aiTimer);
  aiTimer = null;
  aiThinking = false;
  board = [
    [...'rnbqkbnr'], [...'pppppppp'],
    [...'........'], [...'........'], [...'........'], [...'........'],
    [...'PPPPPPPP'], [...'RNBQKBNR']
  ];
  turn = 'white';
  selectedSquare = null;
  selectedMoves = [];
  enPassantTarget = null;
  castlingRights = { whiteKing: true, whiteQueen: true, blackKing: true, blackQueen: true };
  lastMove = null;
  gameOver = false;
  moveHistory = [];
  whiteCaptured = [];
  blackCaptured = [];
  winOverlay.hidden = true;
  render();
  renderMoveHistory();
  updateStatus();
}

function colorOf(piece) {
  if (!piece || piece === '.') return null;
  return piece === piece.toUpperCase() ? 'white' : 'black';
}

function inside(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

function isSquareAttacked(row, col, byColor) {
  const pawn = byColor === 'white' ? 'P' : 'p';
  const pawnRow = row + (byColor === 'white' ? 1 : -1);
  for (const pawnCol of [col - 1, col + 1]) {
    if (inside(pawnRow, pawnCol) && board[pawnRow][pawnCol] === pawn) return true;
  }

  const knight = byColor === 'white' ? 'N' : 'n';
  for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
    const r = row + dr, c = col + dc;
    if (inside(r, c) && board[r][c] === knight) return true;
  }

  const enemyKing = byColor === 'white' ? 'K' : 'k';
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if ((dr || dc) && inside(row + dr, col + dc) && board[row + dr][col + dc] === enemyKing) return true;
    }
  }

  const directions = [
    [-1, 0, 'rook'], [1, 0, 'rook'], [0, -1, 'rook'], [0, 1, 'rook'],
    [-1, -1, 'bishop'], [-1, 1, 'bishop'], [1, -1, 'bishop'], [1, 1, 'bishop']
  ];
  const rook = byColor === 'white' ? 'R' : 'r';
  const bishop = byColor === 'white' ? 'B' : 'b';
  const queen = byColor === 'white' ? 'Q' : 'q';
  for (const [dr, dc, kind] of directions) {
    let r = row + dr, c = col + dc;
    while (inside(r, c)) {
      const piece = board[r][c];
      if (piece !== '.') {
        if (piece === queen || piece === (kind === 'rook' ? rook : bishop)) return true;
        break;
      }
      r += dr;
      c += dc;
    }
  }
  return false;
}

function findKing(color) {
  const king = color === 'white' ? 'K' : 'k';
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (board[row][col] === king) return [row, col];
    }
  }
  return null;
}

function isInCheck(color) {
  const king = findKing(color);
  return king ? isSquareAttacked(king[0], king[1], color === 'white' ? 'black' : 'white') : false;
}

function pseudoMoves(row, col) {
  const piece = board[row][col];
  const color = colorOf(piece);
  const moves = [];
  const add = (r, c, extra = {}) => {
    if (inside(r, c) && colorOf(board[r][c]) !== color) moves.push({ r, c, ...extra });
  };

  if (piece.toLowerCase() === 'p') {
    const direction = color === 'white' ? -1 : 1;
    const startRow = color === 'white' ? 6 : 1;
    const nextRow = row + direction;
    if (inside(nextRow, col) && board[nextRow][col] === '.') {
      add(nextRow, col);
      if (row === startRow && board[row + direction * 2][col] === '.') add(row + direction * 2, col);
    }
    for (const dc of [-1, 1]) {
      const r = row + direction, c = col + dc;
      if (inside(r, c) && colorOf(board[r][c]) === (color === 'white' ? 'black' : 'white')) add(r, c);
      if (enPassantTarget && enPassantTarget.r === r && enPassantTarget.c === c) {
        moves.push({ r, c, enPassant: true });
      }
    }
  } else if (piece.toLowerCase() === 'n') {
    for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) add(row + dr, col + dc);
  } else if (piece.toLowerCase() === 'k') {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) if (dr || dc) add(row + dr, col + dc);
    }
    const homeRow = color === 'white' ? 7 : 0;
    const enemy = color === 'white' ? 'black' : 'white';
    const kingRight = color === 'white' ? 'whiteKing' : 'blackKing';
    const queenRight = color === 'white' ? 'whiteQueen' : 'blackQueen';
    if (row === homeRow && col === 4 && !isSquareAttacked(row, col, enemy)) {
      if (castlingRights[kingRight] && board[homeRow][7] === (color === 'white' ? 'R' : 'r') &&
          board[homeRow][5] === '.' && board[homeRow][6] === '.' &&
          !isSquareAttacked(homeRow, 5, enemy) && !isSquareAttacked(homeRow, 6, enemy)) {
        moves.push({ r: homeRow, c: 6, castle: 'king' });
      }
      if (castlingRights[queenRight] && board[homeRow][0] === (color === 'white' ? 'R' : 'r') &&
          board[homeRow][1] === '.' && board[homeRow][2] === '.' && board[homeRow][3] === '.' &&
          !isSquareAttacked(homeRow, 3, enemy) && !isSquareAttacked(homeRow, 2, enemy)) {
        moves.push({ r: homeRow, c: 2, castle: 'queen' });
      }
    }
  } else {
    const directions = [];
    if (piece.toLowerCase() === 'r' || piece.toLowerCase() === 'q') directions.push([-1, 0], [1, 0], [0, -1], [0, 1]);
    if (piece.toLowerCase() === 'b' || piece.toLowerCase() === 'q') directions.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
    for (const [dr, dc] of directions) {
      let r = row + dr, c = col + dc;
      while (inside(r, c)) {
        if (board[r][c] === '.') moves.push({ r, c });
        else {
          if (colorOf(board[r][c]) !== color) moves.push({ r, c });
          break;
        }
        r += dr;
        c += dc;
      }
    }
  }
  return moves;
}

function leavesKingInCheck(fromRow, fromCol, move) {
  const piece = board[fromRow][fromCol];
  const captured = move.enPassant ? board[fromRow][move.c] : board[move.r][move.c];
  board[fromRow][fromCol] = '.';
  board[move.r][move.c] = piece;
  if (move.enPassant) board[fromRow][move.c] = '.';
  const unsafe = isInCheck(colorOf(piece));
  board[fromRow][fromCol] = piece;
  board[move.r][move.c] = move.enPassant ? '.' : captured;
  if (move.enPassant) board[fromRow][move.c] = captured;
  return unsafe;
}

function legalMoves(row, col) {
  return pseudoMoves(row, col).filter(move => !leavesKingInCheck(row, col, move));
}

function hasAnyLegalMove(color) {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (colorOf(board[row][col]) === color && legalMoves(row, col).length) return true;
    }
  }
  return false;
}

function renderMoveHistory() {
  moveHistoryElement.innerHTML = '';
  for (let index = 0; index < moveHistory.length; index += 2) {
    const number = document.createElement('span');
    number.className = 'move-number';
    number.textContent = `${Math.floor(index / 2) + 1}.`;
    moveHistoryElement.appendChild(number);
    for (let side = 0; side < 2; side++) {
      const entry = document.createElement('span');
      entry.className = `move-entry${index + side === moveHistory.length - 1 ? ' latest' : ''}`;
      entry.textContent = moveHistory[index + side] || '';
      moveHistoryElement.appendChild(entry);
    }
  }
  whiteCapturedElement.textContent = whiteCaptured.map(piece => pieceSymbols[piece]).join(' ') || '—';
  blackCapturedElement.textContent = blackCaptured.map(piece => pieceSymbols[piece]).join(' ') || '—';
  moveHistoryElement.scrollTop = moveHistoryElement.scrollHeight;
}

function updateStatus() {
  const checked = isInCheck(turn);
  if (!hasAnyLegalMove(turn)) {
    gameOver = true;
    statusElement.textContent = checked
      ? `Skakmat! ${turn === 'white' ? 'Hitam' : 'Putih'} menang.`
      : 'Remis — tidak ada langkah legal.';
    if (checked) showCheckmateOverlay();
    return;
  }
  const currentPlayer = gameMode === 'single' && turn === 'black'
    ? 'Giliran Komputer'
    : `Giliran ${turn === 'white' ? 'Putih' : 'Hitam'}`;
  statusElement.textContent = `${currentPlayer}${checked ? ' — SKAK!' : ''}`;
}

function showCheckmateOverlay() {
  const winnerColor = turn === 'white' ? 'black' : 'white';
  const winner = gameMode === 'single' && winnerColor === 'black'
    ? 'Komputer'
    : winnerColor === 'white' ? 'Putih' : 'Hitam';
  winDescription.textContent = `${winner} memenangkan permainan.`;
  winOverlay.hidden = false;
  winDismissButton.focus();
}

function dismissCheckmateOverlay() {
  winOverlay.hidden = true;
  boardElement.children[0]?.focus();
}

function handleSquareClick(row, col) {
  if (gameOver || aiThinking || (gameMode === 'single' && turn === 'black')) return;
  const chosenMove = selectedMoves.find(move => move.r === row && move.c === col);
  if (chosenMove) {
    const moveVisual = captureMoveVisual(selectedSquare);
    makeMove(selectedSquare, chosenMove);
    selectedSquare = null;
    selectedMoves = [];
    turn = turn === 'white' ? 'black' : 'white';
    render();
    animateMoveVisual(moveVisual, [row, col]);
    updateStatus();
    if (gameMode === 'single' && turn === 'black' && !gameOver) scheduleComputerMove();
    return;
  }

  if (colorOf(board[row][col]) === turn) {
    selectedSquare = [row, col];
    selectedMoves = legalMoves(row, col);
  } else {
    selectedSquare = null;
    selectedMoves = [];
  }
  render();
}

function makeMove(from, move) {
  const [fromRow, fromCol] = from;
  const piece = board[fromRow][fromCol];
  const color = colorOf(piece);
  const captured = move.enPassant ? board[fromRow][move.c] : board[move.r][move.c];
  const homeRow = color === 'white' ? 7 : 0;

  if (piece === 'K') castlingRights.whiteKing = castlingRights.whiteQueen = false;
  if (piece === 'k') castlingRights.blackKing = castlingRights.blackQueen = false;
  if (piece === 'R' && fromRow === 7 && fromCol === 0) castlingRights.whiteQueen = false;
  if (piece === 'R' && fromRow === 7 && fromCol === 7) castlingRights.whiteKing = false;
  if (piece === 'r' && fromRow === 0 && fromCol === 0) castlingRights.blackQueen = false;
  if (piece === 'r' && fromRow === 0 && fromCol === 7) castlingRights.blackKing = false;
  if (captured === 'R' && move.r === 7 && move.c === 0) castlingRights.whiteQueen = false;
  if (captured === 'R' && move.r === 7 && move.c === 7) castlingRights.whiteKing = false;
  if (captured === 'r' && move.r === 0 && move.c === 0) castlingRights.blackQueen = false;
  if (captured === 'r' && move.r === 0 && move.c === 7) castlingRights.blackKing = false;

  board[fromRow][fromCol] = '.';
  if (move.enPassant) board[fromRow][move.c] = '.';
  board[move.r][move.c] = piece;

  if (move.castle === 'king') {
    board[homeRow][5] = board[homeRow][7];
    board[homeRow][7] = '.';
  } else if (move.castle === 'queen') {
    board[homeRow][3] = board[homeRow][0];
    board[homeRow][0] = '.';
  }

  if (piece === 'P' && move.r === 0) board[move.r][move.c] = 'Q';
  if (piece === 'p' && move.r === 7) board[move.r][move.c] = 'q';
  enPassantTarget = Math.abs(move.r - fromRow) === 2 ? { r: (move.r + fromRow) / 2, c: fromCol } : null;
  lastMove = { from: [fromRow, fromCol], to: [move.r, move.c] };

  if (captured !== '.') (color === 'white' ? whiteCaptured : blackCaptured).push(captured);
  const notation = move.castle
    ? (move.castle === 'king' ? 'O-O' : 'O-O-O')
    : `${files[fromCol]}${8 - fromRow}-${files[move.c]}${8 - move.r}`;
  moveHistory.push(notation);
  renderMoveHistory();
}

function render() {
  boardElement.innerHTML = '';
  const checkedKing = isInCheck(turn) ? findKing(turn) : null;
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const square = document.createElement('button');
      const light = (row + col) % 2 === 0;
      square.type = 'button';
      square.className = `square ${light ? 'light' : 'dark'}`;
      square.setAttribute('role', 'gridcell');
      square.setAttribute('aria-label', `${files[col]}${8 - row}${board[row][col] === '.' ? '' : `, ${pieceName(board[row][col])}`}`);
      if (selectedSquare && selectedSquare[0] === row && selectedSquare[1] === col) square.classList.add('selected');
      if (lastMove && (sameSquare(lastMove.from, [row, col]) || sameSquare(lastMove.to, [row, col]))) square.classList.add('last-move');
      if (checkedKing && checkedKing[0] === row && checkedKing[1] === col) square.classList.add('in-check');

      const move = selectedMoves.find(candidate => candidate.r === row && candidate.c === col);
      if (move) {
        const marker = document.createElement('span');
        marker.className = board[row][col] === '.' ? 'move-dot' : 'capture-mark';
        square.appendChild(marker);
      }
      if (board[row][col] !== '.') {
        const piece = document.createElement('span');
        piece.className = `piece ${colorOf(board[row][col])}`;
        piece.textContent = pieceSymbols[board[row][col]];
        square.appendChild(piece);
      }
      if (col === 0 || row === 7) {
        const coordinate = document.createElement('span');
        coordinate.className = 'coordinate';
        coordinate.textContent = col === 0 ? String(8 - row) : files[col];
        square.appendChild(coordinate);
      }
      square.addEventListener('click', () => handleSquareClick(row, col));
      boardElement.appendChild(square);
    }
  }
}

function captureMoveVisual(from) {
  const [row, col] = from;
  const piece = boardElement.children[row * 8 + col]?.querySelector('.piece');
  if (!piece) return null;
  return { clone: piece.cloneNode(true), rect: piece.getBoundingClientRect() };
}

function animateMoveVisual(visual, destination) {
  if (!visual || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const [row, col] = destination;
  const target = boardElement.children[row * 8 + col]?.querySelector('.piece');
  if (!target || typeof visual.clone.animate !== 'function') return;

  const targetRect = target.getBoundingClientRect();
  const clone = visual.clone;
  clone.style.position = 'fixed';
  clone.style.left = `${targetRect.left}px`;
  clone.style.top = `${targetRect.top}px`;
  clone.style.width = `${targetRect.width}px`;
  clone.style.height = `${targetRect.height}px`;
  clone.style.margin = '0';
  clone.style.pointerEvents = 'none';
  clone.style.zIndex = '1000';
  clone.style.willChange = 'transform';
  document.body.appendChild(clone);
  target.style.visibility = 'hidden';

  const animation = clone.animate([
    { transform: `translate3d(${visual.rect.left - targetRect.left}px, ${visual.rect.top - targetRect.top}px, 0)` },
    { transform: 'translate3d(0, 0, 0)' }
  ], {
    duration: 700,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    fill: 'both'
  });
  animation.onfinish = () => {
    clone.remove();
    target.style.visibility = '';
  };
}

function sameSquare(a, b) {
  return a[0] === b[0] && a[1] === b[1];
}

function pieceName(piece) {
  const names = { K: 'raja putih', Q: 'ratu putih', R: 'benteng putih', B: 'gajah putih', N: 'kuda putih', P: 'pion putih', k: 'raja hitam', q: 'ratu hitam', r: 'benteng hitam', b: 'gajah hitam', n: 'kuda hitam', p: 'pion hitam' };
  return names[piece];
}

function chooseComputerMove(moves) {
  if (aiLevel === 'easy') return moves[Math.floor(Math.random() * moves.length)];

  const values = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
  let bestScore = -Infinity;
  let bestMoves = [];
  for (const candidate of moves) {
    const [fromRow, fromCol] = candidate.from;
    const movedPiece = board[fromRow][fromCol];
    const capturedPiece = candidate.move.enPassant
      ? board[fromRow][candidate.move.c]
      : board[candidate.move.r][candidate.move.c];
    let score = capturedPiece === '.' ? 0 : values[capturedPiece.toLowerCase()] * 10;
    if (movedPiece === 'p' && candidate.move.r === 7) score += 80;
    score += (3.5 - Math.abs(3.5 - candidate.move.c)) * (aiLevel === 'hard' ? 0.7 : 0.3);
    if (aiLevel === 'hard') {
      const originalPiece = board[candidate.move.r][candidate.move.c];
      board[fromRow][fromCol] = '.';
      board[candidate.move.r][candidate.move.c] = movedPiece;
      if (candidate.move.enPassant) board[fromRow][candidate.move.c] = '.';
      const givesCheck = isInCheck('white');
      board[fromRow][fromCol] = movedPiece;
      board[candidate.move.r][candidate.move.c] = originalPiece;
      if (candidate.move.enPassant) board[fromRow][candidate.move.c] = 'P';
      if (givesCheck) score += 2;
    }
    score += Math.random() * (aiLevel === 'hard' ? 0.15 : 0.5);
    if (score > bestScore) {
      bestScore = score;
      bestMoves = [candidate];
    } else if (score === bestScore) {
      bestMoves.push(candidate);
    }
  }
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

function scheduleComputerMove() {
  aiThinking = true;
  statusElement.textContent = 'Komputer sedang berpikir...';
  aiTimer = setTimeout(() => {
    if (gameOver) {
      aiThinking = false;
      aiTimer = null;
      return;
    }
    const moves = [];
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if (colorOf(board[row][col]) !== 'black') continue;
        for (const move of legalMoves(row, col)) moves.push({ from: [row, col], move });
      }
    }

    aiThinking = false;
    aiTimer = null;
    let moveVisual = null;
    let destination = null;
    if (moves.length) {
      const choice = chooseComputerMove(moves);
      moveVisual = captureMoveVisual(choice.from);
      destination = [choice.move.r, choice.move.c];
      makeMove(choice.from, choice.move);
      turn = 'white';
    }
    render();
    if (destination) animateMoveVisual(moveVisual, destination);
    updateStatus();
  }, 450);
}

function startGame(mode, level = 'medium') {
  gameMode = mode;
  aiLevel = level;
  modeMenu.hidden = true;
  levelMenu.hidden = true;
  gamePlay.hidden = false;
  menuButton.hidden = false;
  resetButton.hidden = false;
  resignButton.hidden = false;
  resetGame();
}

function showModeMenu() {
  gameMode = null;
  resetGame();
  gamePlay.hidden = true;
  levelMenu.hidden = true;
  modeMenu.hidden = false;
  menuButton.hidden = true;
  resetButton.hidden = true;
  resignButton.hidden = true;
}

function resignGame() {
  if (gameOver || !gameMode) return;
  gameOver = true;
  if (aiTimer) clearTimeout(aiTimer);
  aiTimer = null;
  aiThinking = false;
  const winner = turn === 'white' ? 'Hitam' : 'Putih';
  statusElement.textContent = `${winner} menang — ${turn === 'white' ? 'Putih' : 'Hitam'} menyerah.`;
}

singlePlayerButton.addEventListener('click', () => {
  modeMenu.hidden = true;
  levelMenu.hidden = false;
});
levelButtons.forEach(button => {
  button.addEventListener('click', () => startGame('single', button.dataset.level));
});
backToModesButton.addEventListener('click', () => {
  levelMenu.hidden = true;
  modeMenu.hidden = false;
});
multiplayerButton.addEventListener('click', () => startGame('multi'));
menuButton.addEventListener('click', showModeMenu);
resetButton.addEventListener('click', resetGame);
resignButton.addEventListener('click', resignGame);
winDismissButton.addEventListener('click', dismissCheckmateOverlay);
winMenuButton.addEventListener('click', showModeMenu);
winOverlay.addEventListener('keydown', event => {
  if (event.key === 'Escape') dismissCheckmateOverlay();
});
showModeMenu();

const loadingScreen = document.getElementById('loadingScreen');
window.setTimeout(() => {
  loadingScreen.classList.add('is-hidden');
  window.setTimeout(() => loadingScreen.remove(), 500);
}, 1500);