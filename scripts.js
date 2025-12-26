const workspace = document.getElementById("workspace");
const sideMenu = document.getElementById("sideMenu");
let startBtn = document.getElementById("startBtn");

let openWindows = [];

/*
* Creates a new dynamic window within the workspace.
*/
function createWindow(id) {
    const win = document.createElement("div");
    win.className = "window";
    win.dataset.id = id;

    win.innerHTML = `
        <h2>Janela ${id}</h2>
        <p>Conteúdo da janela ${id}</p>
        <button 
            class="close-btn" 
            style="
                position:absolute;
                top:10px;
                right:10px;
                background:#7c3aed;
                border:none;
                color:#fff;
                border-radius:4px;
                padding:2px 8px;
                cursor:pointer;
            "
        >
            ×
        </button>
    `;

    win.querySelector(".close-btn").addEventListener("click", () => {
        closeWindow(id);
    });

    workspace.appendChild(win);
    openWindows.push({ id, element: win });

    updateGridColumns();
    updateStartBtnVisibility();
}

/*
* Closes and removes an existing window.
*/
function closeWindow(id) {
    const index = openWindows.findIndex(w => w.id === id);
    if (index === -1) return;

    openWindows[index].element.remove();
    openWindows.splice(index, 1);

    updateGridColumns();
    updateStartBtnVisibility();
}

/*
* Controls the workspace layout based on the number of open windows.
*/
function updateGridColumns() {
    if (openWindows.length === 1) {
        workspace.style.gridTemplateColumns = "1fr";
        workspace.style.gridAutoRows = "1fr";

        if (openWindows[0]?.element) {
            openWindows[0].element.style.height = "100%";
            openWindows[0].element.style.minHeight = "100%";
        }
    } else {
        workspace.style.gridTemplateColumns = "repeat(2, 1fr)";
        workspace.style.gridAutoRows = "";

        openWindows.forEach(w => {
            w.element.style.height = "";
            w.element.style.minHeight = "";
        });
    }
}

/*
* Toggles the state of a window.
*/
function toggleWindow(id) {
    const exists = openWindows.find(w => w.id === id);

    if (exists) {
        closeWindow(id);
    } else {
        createWindow(id);
    }
}

/*
* Controls the display of the side menu and the home button.
*/
function updateStartBtnVisibility() {
    if (openWindows.length === 0) {
        sideMenu.style.display = "none";

        if (!document.getElementById("startBtn")) {
            const btn = document.createElement("button");
            btn.id = "startBtn";
            btn.textContent = "Abrir primeira janela";
            btn.onclick = handleStartBtn;

            btn.style.position = "absolute";
            btn.style.left = "50%";
            btn.style.top = "50%";
            btn.style.transform = "translate(-50%, -50%)";

            workspace.appendChild(btn);
        }
    } else {
        sideMenu.style.display = "block";

        const btn = document.getElementById("startBtn");
        if (btn) btn.remove();
    }
}

/*
* Home button action function.
*/
function handleStartBtn() {
    toggleWindow("1");
}

if (startBtn) {
    startBtn.onclick = handleStartBtn;
}

document.querySelectorAll(".menu-buttons button").forEach(btn => {
    btn.addEventListener("click", () => {
        toggleWindow(btn.dataset.window);
    });
});