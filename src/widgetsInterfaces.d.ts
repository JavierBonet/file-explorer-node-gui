import {
  FlexLayout,
  QImage,
  QPixmap,
  QPoint,
  QPushButton,
  QWidget,
} from "@nodegui/nodegui";

interface WidgetsFactory {
  createFolderWidget: () => FolderWidget;
  createFileWidget: () => FileWidget;
  createPushButtonWidget: () => QPushButton;
}

interface RightClickable {
  onRightClick: (position: QPoint) => void;
}

type BaseFileSystemWidget<T> = T & { getWidget: () => T };

type FolderWidget = BaseFileSystemWidget<QPixmap> & RightClickable;

// interface FileWidget {
//   setText: (label: string) => void;
// }

type FileWidget = BaseFileSystemWidget<QPixmap> & RightClickable;

interface DialogMenuHandler {
  open: (position: QPoint) => void;
  close: () => void;
}
