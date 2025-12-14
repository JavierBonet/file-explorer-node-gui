import { QMenu, QAction, QPoint } from "@nodegui/nodegui";

export default class FolderDialogMenuHandler {
  private dialogMenu: QMenu;

  constructor() {
    this.dialogMenu = new QMenu();

    const actions = [
      { text: "Open", onClick: () => console.log("Open clicked") },
      { text: "Copy", onClick: () => console.log("Copy clicked") },
      { text: "Delete", onClick: () => console.log("Delete clicked") },
    ];

    actions.forEach(({ text, onClick }) => {
      const menuAction = new QAction();
      menuAction.setText(text);
      menuAction.addEventListener("triggered", onClick);
      this.dialogMenu.addAction(menuAction);
    });

    this.dialogMenu.hide();
  }

  open(position: QPoint) {
    this.dialogMenu.popup(position);
  }

  close() {
    this.dialogMenu.hide();
  }
}
