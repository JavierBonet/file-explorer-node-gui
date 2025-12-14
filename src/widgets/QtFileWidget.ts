import { QPixmap, QPoint } from "@nodegui/nodegui";
import { DialogMenuHandler, FileWidget } from "src/widgetsInterfaces";

const fileImagePath = "assets/images/widgets/file.png";

export default class QtFileWidget extends QPixmap implements FileWidget {
  widget: QPixmap;
  private dialogMenuHandler: DialogMenuHandler;

  constructor() {
    super();
    const image = new QPixmap(fileImagePath);
    this.widget = image.scaled(50, 50);
    // this.dialogMenuHandler = new FolderDialogMenuHandler(layout);
  }
  getWidget() {
    return this.widget;
  }

  onRightClick(position: QPoint) {
    this.dialogMenuHandler.open(position);
  }
}
