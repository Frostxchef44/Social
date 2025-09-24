window.onload = function () {

    const backgroundMusic = document.getElementById('background-music');

    function startGame() {
        backgroundMusic.play()
    }

    function pauseGame() {
        backgroundMusic.pause()
    }

    document.onkeydown = function handleKeyDown(e) {
            var key = e.keyCode; // Obtient le code de la touche pressée
            var newDirection;
            switch (key) {
                case 8:
                    pauseGame();
                    break;
                case 32: // Touche Espace pour redémarrer le jeu
                    startGame();
                    return;
                default:
                    return;
            }
    };
};