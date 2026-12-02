// Calculate initial size of draggable piece
const draggablePiece = document.querySelector(".draggable-piece");
const pieceWidthSpan = document.querySelector(".piece-width");
const pieceHeightSpan = document.querySelector(".piece-height");
const initialPieceRect = draggablePiece.getBoundingClientRect();
const initialPieceWidthInPx = initialPieceRect.width;
const initialPieceHeightInPx = initialPieceRect.height;
const initialPieceWidthInCm = initialPieceWidthInPx / 2.5;
const initialPieceHeightInCm = initialPieceHeightInPx / 2.5;
const initialPieceWidthInInches = initialPieceWidthInPx / 6.35;
const initialPieceHeightInInches = initialPieceHeightInPx / 6.35;

// Display initial size of piece that appears on pageload
pieceWidthSpan.textContent = initialPieceWidthInCm.toFixed(1);
pieceHeightSpan.textContent = initialPieceHeightInCm.toFixed(1);

const addPieceButton = document.getElementById("add-piece-button");
const piecesContainer = document.getElementById("pieces-container");
const unitsDropdownMenu = document.getElementById("units");

// Calculate initial size of fabric
const fabric = document.querySelector(".fabric");
const fabricWidthSpan = document.querySelector(".fabric-width");
const fabricHeightSpan = document.querySelector(".fabric-height");
const initialFabricRect = fabric.getBoundingClientRect();
const initialFabricWidthInPx = initialFabricRect.width;
const initialFabricHeightInPx = initialFabricRect.height;
const initialFabricWidthInCm = initialFabricWidthInPx / 2.5;
const initialFabricHeightInCm = initialFabricHeightInPx / 2.5;
const initialFabricWidthInInches = initialFabricWidthInPx / 6.35;
const initialFabricHeightInInches = initialFabricHeightInPx / 6.35;
const fabricUnitSpan = document.querySelector(".fabric-unit");

// Display initial size of fabric
fabricWidthSpan.textContent = initialFabricWidthInCm.toFixed(1);
fabricHeightSpan.textContent = initialFabricHeightInCm.toFixed(1);

// Function to delete pieces
function deletePiece() {
  this.parentElement.remove();
}

// Delete initial piece when X in piece is clicked
const deletePieceButton = document.querySelector(".delete-piece-button");
deletePieceButton.addEventListener("click", deletePiece);

// Function for the resize listener of fabric
function resizeFabricListener(event) {
  let target = event.target;
  let x = parseFloat(target.getAttribute("data-x")) || 0;
  let y = parseFloat(target.getAttribute("data-y")) || 0;

  target.style.width = event.rect.width + "px";
  target.style.height = event.rect.height + "px";

  x += event.deltaRect.left;
  y += event.deltaRect.top;

  target.style.transform = `translate(${x}px, ${y}px)`;
  target.setAttribute("data-x", x);
  target.setAttribute("data-y", y);

  // Find dimensions of fabric when resized
  const fabricWidthInPx = event.rect.width;
  const fabricHeightInPx = event.rect.height;

  // Convert dimensions to cm
  const fabricWidthInCm = fabricWidthInPx / 2.5;
  const fabricHeightInCm = fabricHeightInPx / 2.5;

  // Convert dimensions to inches
  const fabricWidthInInches = fabricWidthInPx / 6.35;
  const fabricHeightInInches = fabricHeightInPx / 6.35;

  // Add dimensions to text content of fabric
  const selectedUnit = unitsDropdownMenu.value;
  if (selectedUnit === "cm") {
    target.querySelector(".fabric-width").textContent =
      fabricWidthInCm.toFixed(1);
    target.querySelector(".fabric-height").textContent =
      fabricHeightInCm.toFixed(1);
  } else {
    target.querySelector(".fabric-width").textContent =
      fabricWidthInInches.toFixed(2);
    target.querySelector(".fabric-height").textContent =
      fabricHeightInInches.toFixed(2);
  }

  // Call checkOverlap function to check if any of the pieces fall out of the fabric when resizing fabric
  document.querySelectorAll(".draggable-piece").forEach(function () {
    checkOverlap();
  });
}

// Function for the drag listener of pieces
function dragPieceListener(event) {
  const target = event.target;
  // Find the amount the element is moved by...
  const x = (parseFloat(target.getAttribute("data-x")) || 0) + event.dx;
  const y = (parseFloat(target.getAttribute("data-y")) || 0) + event.dy;

  // Translate it by the amount...
  target.style.transform = `translate(${x}px, ${y}px)`;

  // Store the amount as the data attributes
  target.setAttribute("data-x", x);
  target.setAttribute("data-y", y);

  // Call checkOverlap function to check if piece overlaps when dragging
  checkOverlap();
}

// Function for the resize listener of pieces
function resizePieceListener(event) {
  let target = event.target;
  let x = parseFloat(target.getAttribute("data-x")) || 0;
  let y = parseFloat(target.getAttribute("data-y")) || 0;

  target.style.width = event.rect.width + "px";
  target.style.height = event.rect.height + "px";

  x += event.deltaRect.left;
  y += event.deltaRect.top;

  // Translate it by the amount...
  target.style.transform = `translate(${x}px, ${y}px)`;

  target.setAttribute("data-x", x);
  target.setAttribute("data-y", y);

  // Find dimensions of piece when resized
  const pieceWidthInPx = event.rect.width;
  const pieceHeightInPx = event.rect.height;

  // Convert dimensions to cm
  const pieceWidthInCm = pieceWidthInPx / 2.5;
  const pieceHeightInCm = pieceHeightInPx / 2.5;

  // Convert dimensions to inches
  const pieceWidthInInches = pieceWidthInPx / 6.35;
  const pieceHeightInInches = pieceHeightInPx / 6.35;

  // Add dimensions to text content of piece
  const selectedUnit = unitsDropdownMenu.value;
  if (selectedUnit === "cm") {
    target.querySelector(".piece-width").textContent =
      pieceWidthInCm.toFixed(1);
    target.querySelector(".piece-height").textContent =
      pieceHeightInCm.toFixed(1);
  } else {
    target.querySelector(".piece-width").textContent =
      pieceWidthInInches.toFixed(2);
    target.querySelector(".piece-height").textContent =
      pieceHeightInInches.toFixed(2);
  }

  // Call checkOverlap function to check if piece overlaps when resizing
  checkOverlap();
}

// Function to check if dragged or resized piece overlaps with another piece or is outside fabric/container
function checkOverlap() {
  const pieces = document.querySelectorAll(".draggable-piece");
  const fabricRect = fabric.getBoundingClientRect();
  const piecesContainerRect = piecesContainer.getBoundingClientRect();

  pieces.forEach(function (piece) {
    const pieceRect = piece.getBoundingClientRect();

    // If piece is outside fabric, evaluate isOutsideFabric to true
    const isOutsideFabric =
      pieceRect.left < fabricRect.left ||
      pieceRect.right > fabricRect.right ||
      pieceRect.top < fabricRect.top ||
      pieceRect.bottom > fabricRect.bottom;

    // If piece is outside piecesContainer, evaluate isOutsideContainer to true
    const isOutsideContainer =
      pieceRect.left < piecesContainerRect.left ||
      pieceRect.right > piecesContainerRect.right ||
      pieceRect.top < piecesContainerRect.top ||
      pieceRect.bottom > piecesContainerRect.bottom;

    // Check if piece overlaps another piece
    let isOverlapping = false;

    pieces.forEach(function (otherPiece) {
      // Skip the piece being evaluated
      if (otherPiece === piece) return;

      const otherRect = otherPiece.getBoundingClientRect();

      if (
        pieceRect.left < otherRect.right &&
        pieceRect.right > otherRect.left &&
        pieceRect.top < otherRect.bottom &&
        pieceRect.bottom > otherRect.top
      ) {
        isOverlapping = true;
      }
    });

    // Add and remove class to reflect whether piece is overlapping and/or outside
    if (!isOutsideContainer) {
      piece.classList.add("can-drop");
    } else if (isOutsideFabric || isOverlapping) {
      piece.classList.remove("can-drop");
    } else {
      piece.classList.add("can-drop");
    }
  });
}

interact(".fabric").resizable({
  edges: {
    top: false,
    right: true,
    bottom: true,
    left: true,
  },
  listeners: {
    move: resizeFabricListener,
  },
  modifiers: [
    interact.modifiers.restrictSize({
      min: { width: 25, height: 25 },
    }),
  ],
});

interact(".draggable-piece")
  .draggable({
    autoScroll: true,
    listeners: { move: dragPieceListener },
    ignoreFrom: ".delete-piece-button",
  })
  .resizable({
    edges: {
      top: true,
      right: true,
      bottom: true,
      left: true,
    },
    listeners: {
      move: resizePieceListener,
    },
    modifiers: [
      interact.modifiers.restrictSize({
        min: { width: 14, height: 14 },
      }),
    ],
    ignoreFrom: ".delete-piece-button",
  })
  // Enable dragging on piece size element and its children
  .actionChecker(function (pointer, event, action) {
    if (interact.matchesSelector(event.target, ".piece-size, .piece-size *")) {
      return { name: "drag" };
    }

    return action;
  });

addPieceButton.addEventListener("click", function () {
  // Generate new piece when button is clicked
  const newPiece = document.createElement("div");
  newPiece.classList.add("draggable-piece");
  newPiece.classList.add("can-drop");
  piecesContainer.append(newPiece);

  // Add the piece size span and piece size to the new piece
  const selectedUnit = unitsDropdownMenu.value;
  if (selectedUnit === "cm") {
    newPiece.insertAdjacentHTML(
      "beforeend",
      `<span class="piece-size"><span class="piece-width">${initialPieceWidthInCm.toFixed(1)}</span>&times;<span class="piece-height">${initialPieceHeightInCm.toFixed(1)}</span>&nbsp;<span class="piece-unit">cm</span></span>`,
    );
  } else {
    newPiece.insertAdjacentHTML(
      "beforeend",
      `<span class="piece-size"><span class="piece-width">${initialPieceWidthInInches.toFixed(2)}</span>&times;<span class="piece-height">${initialPieceHeightInInches.toFixed(2)}</span>&nbsp;<span class="piece-unit">in</span></span>`,
    );
  }

  // Add button to delete piece
  const deletePieceButton = document.createElement("span");
  deletePieceButton.classList.add("delete-piece-button");
  newPiece.append(deletePieceButton);

  // Add deletion function
  deletePieceButton.addEventListener("click", deletePiece);
});

// Add/remove .hovered for addPieceButton as replacement for ::hovered
// to make it work for touch gestures
addPieceButton.addEventListener("pointerover", function () {
  addPieceButton.classList.add("hovered");
});

addPieceButton.addEventListener("pointerout", function () {
  addPieceButton.classList.remove("hovered");
});

// Toggle measurement units between cm and inches
unitsDropdownMenu.addEventListener("change", function () {
  const selectedUnit = unitsDropdownMenu.value;
  const draggablePieces = document.querySelectorAll(".draggable-piece");
  if (selectedUnit === "cm") {
    // Convert sizes of pieces to cm
    draggablePieces.forEach(function (draggablePiece) {
      const draggablePieceRect = draggablePiece.getBoundingClientRect();
      const draggablePieceWidthInPx = draggablePieceRect.width;
      const draggablePieceHeightInPx = draggablePieceRect.height;
      const draggablePieceWidthInCm = draggablePieceWidthInPx / 2.5;
      const draggablePieceHeightInCm = draggablePieceHeightInPx / 2.5;

      draggablePiece.querySelector(".piece-width").textContent =
        draggablePieceWidthInCm.toFixed(1);
      draggablePiece.querySelector(".piece-height").textContent =
        draggablePieceHeightInCm.toFixed(1);
      draggablePiece.querySelector(".piece-unit").textContent = "cm";

      // Convert size of fabric to cm
      const fabricRect = fabric.getBoundingClientRect();
      const fabricWidthInPx = fabricRect.width;
      const fabricHeightInPx = fabricRect.height;
      const fabricWidthInCm = fabricWidthInPx / 2.5;
      const fabricHeightInCm = fabricHeightInPx / 2.5;

      fabricWidthSpan.textContent = fabricWidthInCm.toFixed(1);
      fabricHeightSpan.textContent = fabricHeightInCm.toFixed(1);
      fabricUnitSpan.textContent = "cm";
    });
  } else {
    // Convert sizes of pieces to inches
    draggablePieces.forEach(function (draggablePiece) {
      const draggablePieceRect = draggablePiece.getBoundingClientRect();
      const draggablePieceWidthInPx = draggablePieceRect.width;
      const draggablePieceHeightInPx = draggablePieceRect.height;
      const draggablePieceWidthInInches = draggablePieceWidthInPx / 6.35;
      const draggablePieceHeightInInches = draggablePieceHeightInPx / 6.35;

      draggablePiece.querySelector(".piece-width").textContent =
        draggablePieceWidthInInches.toFixed(2);
      draggablePiece.querySelector(".piece-height").textContent =
        draggablePieceHeightInInches.toFixed(2);
      draggablePiece.querySelector(".piece-unit").textContent = "in";

      // Convert size of fabric to inches
      const fabricRect = fabric.getBoundingClientRect();
      const fabricWidthInPx = fabricRect.width;
      const fabricHeightInPx = fabricRect.height;
      const fabricWidthInInches = fabricWidthInPx / 6.35;
      const fabricHeightInInches = fabricHeightInPx / 6.35;

      fabricWidthSpan.textContent = fabricWidthInInches.toFixed(2);
      fabricHeightSpan.textContent = fabricHeightInInches.toFixed(2);
      fabricUnitSpan.textContent = "in";
    });
  }
});

// Menu items toggle:

// Variable to keep track of which menu item is open. -1 means no item is open
let menuItemOpen = -1;

// Variable to keep track of menu item that was opened in the preceding click
let previousMenuItemOpened;

const menuItemButtons = document.querySelectorAll(".menu-item-button");
const menuItems = document.querySelectorAll(".menu-item");

menuItemButtons.forEach(function (menuItemButton, buttonIndex) {
  // Add/remove .hovered for menuItemButtons as replacement for ::hovered
  // to make it work for touch gestures
  menuItemButton.addEventListener("pointerover", function () {
    menuItemButton.classList.add("hovered");
  });

  menuItemButton.addEventListener("pointerout", function () {
    menuItemButton.classList.remove("hovered");
  });

  menuItemButton.addEventListener("click", function () {
    // Store the index of the menu item that was opened in the previous click
    previousMenuItemOpened = menuItemOpen;

    // If clicked button index corresponds with item already open, close menu item; else, open menu item.
    if (menuItemOpen === buttonIndex) {
      menuItemOpen = -1;
    } else {
      menuItemOpen = buttonIndex;
    }

    // Add .clicked to button that corresponds with open menu item
    menuItemButtons.forEach(function (menuItemButton, buttonIndex) {
      if (menuItemOpen === buttonIndex) {
        menuItemButton.classList.add("clicked");
      } else {
        menuItemButton.classList.remove("clicked");
      }
    });

    menuItems.forEach(function (menuItem, menuItemIndex) {
      // If menu is opening...
      if (previousMenuItemOpened === -1) {
        // Remove classes that reflect closed/closing menu
        menuItem.classList.remove("menu-closed");
        menuItem.classList.remove("menu-closing");

        // For menu item that corresponds with the button that has been clicked on:
        if (menuItemIndex === menuItemOpen) {
          menuItem.classList.add("menu-opened", "current-opened-item");

          // For menu item that does not correspond with the button that has been clicked on:
        } else {
          menuItem.classList.add("menu-opened", "not-current-opened-item");
        }

        // If menu is closing...
      } else if (menuItemOpen === -1) {
        // Remove classes that reflect opening/open menu
        menuItem.classList.remove(
          "menu-opened",
          "menu-stays-open",
          "current-opened-item",
          "not-current-opened-item",
        );

        // Add class to close menu
        menuItem.classList.add("menu-closing");

        // After 400ms, remove class to close menu and add class that reflects closed menu
        setTimeout(function () {
          menuItem.classList.remove("menu-closing");
          menuItem.classList.add("menu-closed");
        }, 400);

        // If menu is switching...
      } else if (previousMenuItemOpened !== menuItemOpen) {
        // For menu item that corresponds with the button that has been clicked on:
        if (menuItemIndex === menuItemOpen) {
          menuItem.classList.remove("menu-opened", "not-current-opened-item");
          menuItem.classList.add("menu-stays-open", "current-opened-item");

          // For menu item that does not correspond with the button that has been clicked on:
        } else {
          menuItem.classList.remove("menu-opened", "current-opened-item");
          menuItem.classList.add("menu-stays-open", "not-current-opened-item");
        }
      }
    });
  });
});

// When event target is not button or menu item (i.e. when anywhere else on the page is clicked), close all menu items and remove .clicked from all menu item buttons
document.addEventListener("click", function (event) {
  if (
    !event.target.matches(".menu-item-button") &&
    !event.target.closest(".menu-item")
  ) {
    menuItemOpen = -1;

    menuItems.forEach(function (menuItem) {
      menuItem.classList.remove(
        "menu-opened",
        "menu-stays-open",
        "current-opened-item",
        "not-current-opened-item",
      );
      menuItem.classList.add("menu-closing");
      setTimeout(function () {
        menuItem.classList.remove("menu-closing");
        menuItem.classList.add("menu-closed");
      }, 400);
    });

    menuItemButtons.forEach(function (menuItemButton) {
      menuItemButton.classList.remove("clicked");
    });
  }
});
