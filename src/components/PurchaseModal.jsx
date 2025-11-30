const PurchaseModal = ({ onClose, totalPrice }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Payment Successfully</h2>
        
        <div className="border-t border-gray-200 pt-4 pb-6">
          <p className="text-gray-500 mb-2">Thanks for purchasing.</p>
          <p className="text-lg font-semibold text-gray-900">Total: ${totalPrice.toFixed(2)}</p>
        </div>

        <button
          onClick={onClose}
          className="bg-gray-200 text-gray-900 px-16 py-3 rounded-full font-semibold hover:bg-gray-300 transition-colors w-full"
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default PurchaseModal
