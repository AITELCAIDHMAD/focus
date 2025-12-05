import { CheckOutlined } from '@ant-design/icons';
import { Modal } from 'antd';

interface PricingModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function PricingModal({ visible, onClose }: PricingModalProps) {
  const handlePurchase = () => {
    // Handle purchase logic here
    window.open('https://your-payment-link.com', '_blank');
  };

  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
      centered
      className="pricing-modal"
    >
      <div className="text-center py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Upgrade to Premium
        </h2>
        <p className="text-gray-600 mb-8">
          One-time payment. Lifetime access.
        </p>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 mb-8 border-2 border-purple-200">
          <div className="mb-6">
            <span className="text-5xl font-bold text-gray-900">$19</span>
            <span className="text-gray-600 ml-2">one-time</span>
          </div>

          <div className="space-y-4 text-left">
            <div className="flex items-start gap-3">
              <CheckOutlined className="text-green-600 text-lg mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900">Lifetime Access</p>
                <p className="text-sm text-gray-600">Pay once, use forever</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckOutlined className="text-green-600 text-lg mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900">Block Distracting Websites</p>
                <p className="text-sm text-gray-600">Stay focused by blocking social media, gaming, and adult content</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckOutlined className="text-green-600 text-lg mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900">Manage Your TODOs</p>
                <p className="text-sm text-gray-600">Organize tasks with drag-and-drop Kanban board</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckOutlined className="text-green-600 text-lg mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900">White Board</p>
                <p className="text-sm text-gray-600">Brainstorm ideas with sticky notes</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckOutlined className="text-green-600 text-lg mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900">Local Data Storage</p>
                <p className="text-sm text-gray-600">All your data is saved locally on your device</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckOutlined className="text-green-600 text-lg mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900">Priority Support</p>
                <p className="text-sm text-gray-600">Get help when you need it</p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handlePurchase}
          className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl text-lg"
        >
          Get Lifetime Access
        </button>

        <p className="text-sm text-gray-500 mt-4">
          30-day money-back guarantee
        </p>
      </div>
    </Modal>
  );
}
