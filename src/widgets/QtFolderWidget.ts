import { QPixmap, QPoint } from "@nodegui/nodegui";
import FolderDialogMenuHandler from "src/common/FolderDialogMenuHandler";
import { DialogMenuHandler, FolderWidget } from "src/widgetsInterfaces";

const fileImagePath = "assets/images/widgets/folder.png";

export default class QtFolderWidget extends QPixmap implements FolderWidget {
  widget: QPixmap;
  private dialogMenuHandler: DialogMenuHandler;

  constructor() {
    super();
    const image = new QPixmap(fileImagePath);
    this.widget = image.scaled(50, 50);
    this.dialogMenuHandler = new FolderDialogMenuHandler();
  }

  getWidget() {
    return this.widget;
  }

  onRightClick(position: QPoint) {
    this.dialogMenuHandler.open(position);
  }
}
