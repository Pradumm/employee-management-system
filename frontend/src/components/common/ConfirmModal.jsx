import { Modal } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';

const { confirm } = Modal;

export const showConfirm = ({
  title,
  content,
  onOk,
  onCancel,
  okText = 'Yes',
  cancelText = 'No',
  okType = 'danger',
}) => {
  confirm({
    title,
    icon: <ExclamationCircleOutlined />,
    content,
    okText,
    okType,
    cancelText,
    onOk,
    onCancel,
    centered: true,
  });
};