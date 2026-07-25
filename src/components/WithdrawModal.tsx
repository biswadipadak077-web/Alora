import React, { useState } from 'react';
import {
  X,
  Wallet,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Building2,
  Gift,
  ShieldCheck,
  Clock,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Loader2,
} from 'lucide-react';
import { VOUCHER_BRANDS, UPI_WITHDRAWAL_TIERS, POINTS_TO_INR_RATIO } from '../data/initialData';
import { VoucherBrand, Transaction } from '../types';
import confetti from 'canvas-confetti';

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  pointsBalance: number;
  userUpiId: string;
  onUpdateUpiId: (newUpiId: string) => void;
  onWithdrawSuccess: (transaction: Transaction) => void;
}

export const WithdrawModal: React.FC<WithdrawModalProps> = ({
  isOpen,
  onClose,
  pointsBalance,
  userUpiId,
  onUpdateUpiId,
  onWithdrawSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<'upi' | 'voucher'>('upi');

  // UPI Form state
  const [upiInput, setUpiInput] = useState(userUpiId || '');
  const [selectedUpiTier, setSelectedUpiTier] = useState(UPI_WITHDRAWAL_TIERS[0]);
  const [isProcessingUpi, setIsProcessingUpi] = useState(false);
  const [upiProcessingStep, setUpiProcessingStep] = useState<string>('');
  const [upiError, setUpiError] = useState<string | null>(null);

  // Voucher Form state
  const [selectedBrand, setSelectedBrand] = useState<VoucherBrand>(VOUCHER_BRANDS[0]);
  const [selectedVoucherTier, setSelectedVoucherTier] = useState(VOUCHER_BRANDS[0].denominationPoints[0]);
  const [isProcessingVoucher, setIsProcessingVoucher] = useState(false);

  // Completed Receipt state
  const [completedTx, setCompletedTx] = useState<Transaction | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  // Validate UPI ID
  const validateUpi = (upi: string): boolean => {
    // Basic regex pattern for standard UPI format: user@handle
    const upiRegex = /^[\w.-]+@[\w.-]+$/;
    return upiRegex.test(upi.trim());
  };

  // Handle UPI Cash Withdrawal Submit
  const handleUpiWithdraw = () => {
    setUpiError(null);

    const cleanUpi = upiInput.trim();
    if (!cleanUpi) {
      setUpiError('Please enter a valid UPI ID (e.g., username@okaxis or mobile@paytm).');
      return;
    }

    if (!validateUpi(cleanUpi)) {
      setUpiError('Invalid UPI format. Examples: 9876543210@paytm, user@okaxis, name@ybl');
      return;
    }

    if (pointsBalance < selectedUpiTier.points) {
      setUpiError(`Insufficient points balance! You need ${selectedUpiTier.points.toLocaleString()} pts for ₹${selectedUpiTier.valueInInr}.`);
      return;
    }

    // Update profile default UPI ID
    onUpdateUpiId(cleanUpi);

    setIsProcessingUpi(true);
    setUpiProcessingStep('1/3 Validating UPI ID with NPCI gateway...');

    setTimeout(() => {
      setUpiProcessingStep('2/3 Queuing direct bank payout...');
      setTimeout(() => {
        setUpiProcessingStep('3/3 Finalizing transaction clearance...');
        setTimeout(() => {
          setIsProcessingUpi(false);

          const randomUtr = `UPI/${Math.floor(100000000000 + Math.random() * 900000000000)}`;
          const tx: Transaction = {
            id: `tx_upi_${Date.now()}`,
            type: 'withdraw',
            title: `UPI Cash Payout (₹${selectedUpiTier.valueInInr})`,
            description: `Direct cash transfer to ${cleanUpi}`,
            points: selectedUpiTier.points,
            amountInInr: selectedUpiTier.valueInInr,
            paymentMethod: 'upi',
            upiId: cleanUpi,
            utrNumber: randomUtr,
            status: 'completed',
            createdAt: new Date().toLocaleString(),
          };

          setCompletedTx(tx);
          onWithdrawSuccess(tx);

          confetti({
            particleCount: 100,
            spread: 80,
            origin: { y: 0.6 },
          });
        }, 1200);
      }, 1200);
    }, 1200);
  };

  // Handle Voucher Redemption Submit
  const handleVoucherRedeem = () => {
    if (pointsBalance < selectedVoucherTier.points) {
      return;
    }

    setIsProcessingVoucher(true);

    setTimeout(() => {
      setIsProcessingVoucher(false);

      // Generate voucher code
      const brandPrefix = selectedBrand.id.substring(0, 3).toUpperCase();
      const codePart1 = Math.floor(1000 + Math.random() * 9000);
      const codePart2 = Math.floor(1000 + Math.random() * 9000);
      const codePart3 = Math.floor(1000 + Math.random() * 9000);
      const voucherCode = `${brandPrefix}-${codePart1}-${codePart2}-${codePart3}`;
      const voucherPin = `${Math.floor(1000 + Math.random() * 9000)}`;

      const tx: Transaction = {
        id: `tx_vch_${Date.now()}`,
        type: 'withdraw',
        title: `${selectedBrand.name} (₹${selectedVoucherTier.valueInInr})`,
        description: `Gift voucher code generated instantly`,
        points: selectedVoucherTier.points,
        amountInInr: selectedVoucherTier.valueInInr,
        paymentMethod: 'voucher',
        voucherBrand: selectedBrand.name,
        voucherCode,
        voucherPin,
        status: 'completed',
        createdAt: new Date().toLocaleString(),
      };

      setCompletedTx(tx);
      onWithdrawSuccess(tx);

      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
    }, 1500);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border border-slate-200 rounded-lg max-w-xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative text-slate-900">
        
        {/* Header */}
        <div className="bg-slate-900 p-5 relative flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-indigo-600 flex items-center justify-center text-white">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold uppercase tracking-tight text-white">Withdrawal & Redemption</h2>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium mt-0.5">
                <span>Available Balance:</span>
                <strong className="text-white text-xs font-mono font-bold">{pointsBalance.toLocaleString()} PTS</strong>
                <span className="text-indigo-400 font-mono">(≈ ₹{(pointsBalance / POINTS_TO_INR_RATIO).toFixed(2)})</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Tabs */}
        {!completedTx ? (
          <div className="p-6 overflow-y-auto flex-1">
            
            {/* Method Switcher Tabs */}
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded border border-slate-200 mb-6">
              <button
                onClick={() => {
                  setActiveTab('upi');
                  setUpiError(null);
                }}
                className={`py-2 px-3 rounded font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'upi'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>UPI Direct Cash</span>
              </button>

              <button
                onClick={() => setActiveTab('voucher')}
                className={`py-2 px-3 rounded font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'voucher'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Gift className="w-4 h-4" />
                <span>Gift Vouchers</span>
              </button>
            </div>

            {/* TAB 1: UPI DIRECT CASH TRANSFER */}
            {activeTab === 'upi' && (
              <div className="space-y-5 animate-fadeIn">
                
                {/* Info Alert */}
                <div className="bg-indigo-50 border border-indigo-100 rounded p-3.5 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-indigo-950">
                    <strong className="text-indigo-700 font-bold block mb-0.5 uppercase tracking-wider">Instant Direct UPI Payouts</strong>
                    Enter your UPI ID (GPay, PhonePe, Paytm, BHIM). Money is transferred instantly to your linked bank account!
                  </div>
                </div>

                {/* Amount Select Grid */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                    Select Cash Amount
                  </label>

                  <div className="grid grid-cols-3 gap-2.5">
                    {UPI_WITHDRAWAL_TIERS.map((tier) => {
                      const isSelected = selectedUpiTier.points === tier.points;
                      const hasEnough = pointsBalance >= tier.points;

                      return (
                        <button
                          key={tier.points}
                          onClick={() => setSelectedUpiTier(tier)}
                          className={`p-3 rounded border text-left transition-colors relative cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-50 border-indigo-600 text-slate-900 shadow-xs'
                              : hasEnough
                              ? 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                              : 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
                          }`}
                        >
                          <div className="text-[10px] font-bold text-slate-400 uppercase">{tier.label}</div>
                          <div className="text-lg font-mono font-bold text-indigo-600 mt-0.5">₹{tier.valueInInr}</div>
                          <div className="text-[10px] font-mono text-slate-500 mt-0.5 font-semibold">
                            {tier.points.toLocaleString()} PTS
                          </div>

                          {!hasEnough && (
                            <span className="absolute top-2 right-2 text-[8px] bg-slate-200 text-slate-600 px-1 py-0.5 rounded uppercase">
                              Need Pts
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* UPI ID Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Enter Your UPI ID (VPA)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={upiInput}
                      onChange={(e) => {
                        setUpiInput(e.target.value);
                        setUpiError(null);
                      }}
                      placeholder="e.g. 9876543210@paytm, name@okaxis"
                      className="w-full bg-slate-50 border border-slate-200 rounded py-3 px-4 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 font-mono"
                    />
                    {validateUpi(upiInput) && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 absolute right-3.5 top-3" />
                    )}
                  </div>
                </div>

                {/* Error Banner */}
                {upiError && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                    <span>{upiError}</span>
                  </div>
                )}

                {/* Submit UPI Button */}
                <button
                  disabled={isProcessingUpi || pointsBalance < selectedUpiTier.points}
                  onClick={handleUpiWithdraw}
                  className={`w-full py-3.5 rounded text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer ${
                    isProcessingUpi
                      ? 'bg-amber-100 text-amber-800 border border-amber-200 cursor-wait'
                      : pointsBalance < selectedUpiTier.points
                      ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  {isProcessingUpi ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-amber-700" />
                      <span>{upiProcessingStep}</span>
                    </>
                  ) : pointsBalance < selectedUpiTier.points ? (
                    <span>Need {selectedUpiTier.points.toLocaleString()} PTS</span>
                  ) : (
                    <>
                      <span>Withdraw ₹{selectedUpiTier.valueInInr} Direct to UPI</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

              </div>
            )}

            {/* TAB 2: GIFT VOUCHERS */}
            {activeTab === 'voucher' && (
              <div className="space-y-5 animate-fadeIn">
                
                {/* Brand Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                    Select Gift Voucher Brand
                  </label>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {VOUCHER_BRANDS.map((brand) => {
                      const isSelected = selectedBrand.id === brand.id;
                      return (
                        <button
                          key={brand.id}
                          onClick={() => {
                            setSelectedBrand(brand);
                            setSelectedVoucherTier(brand.denominationPoints[0]);
                          }}
                          className={`p-3 rounded border text-left transition-colors flex items-center gap-3 cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-50 border-indigo-600 text-slate-900 shadow-xs'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <img
                            src={brand.logoUrl}
                            alt={brand.name}
                            className="w-8 h-8 rounded object-cover flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 truncate">{brand.name}</div>
                            <div className="text-[10px] text-slate-500">{brand.category}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Denominations for Selected Brand */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                    Select Value for {selectedBrand.name}
                  </label>

                  <div className="grid grid-cols-3 gap-2">
                    {selectedBrand.denominationPoints.map((den) => {
                      const isSelected = selectedVoucherTier.points === den.points;
                      const hasEnough = pointsBalance >= den.points;

                      return (
                        <button
                          key={den.points}
                          onClick={() => setSelectedVoucherTier(den)}
                          className={`p-3 rounded border text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-50 border-indigo-600 text-slate-900'
                              : hasEnough
                              ? 'bg-white border-slate-200 text-slate-800'
                              : 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
                          }`}
                        >
                          <div className="text-lg font-mono font-bold text-indigo-600">₹{den.valueInInr}</div>
                          <div className="text-[10px] font-mono text-slate-500 font-semibold">{den.points.toLocaleString()} PTS</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit Voucher Button */}
                <button
                  disabled={isProcessingVoucher || pointsBalance < selectedVoucherTier.points}
                  onClick={handleVoucherRedeem}
                  className={`w-full py-3.5 rounded text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer ${
                    isProcessingVoucher
                      ? 'bg-amber-100 text-amber-800 border border-amber-200 cursor-wait'
                      : pointsBalance < selectedVoucherTier.points
                      ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  {isProcessingVoucher ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-amber-700" />
                      <span>Generating Code...</span>
                    </>
                  ) : pointsBalance < selectedVoucherTier.points ? (
                    <span>Need {selectedVoucherTier.points.toLocaleString()} PTS</span>
                  ) : (
                    <>
                      <span>Redeem ₹{selectedVoucherTier.valueInInr} {selectedBrand.name}</span>
                      <Gift className="w-4 h-4" />
                    </>
                  )}
                </button>

              </div>
            )}

          </div>
        ) : (
          /* COMPLETED TRANSACTION RECEIPT VIEW */
          <div className="p-6 text-center animate-fadeIn overflow-y-auto">
            <div className="w-12 h-12 rounded bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700 mx-auto mb-3">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 uppercase">
              {completedTx.paymentMethod === 'upi' ? 'UPI Transfer Successful!' : 'Voucher Generated!'}
            </h3>
            <p className="text-xs text-slate-500 mt-1 mb-6">
              {completedTx.description}
            </p>

            {/* Receipt Box */}
            <div className="bg-slate-50 border border-slate-200 rounded p-4 text-left space-y-3 mb-6">
              
              <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-200">
                <span className="text-slate-500">Amount Paid</span>
                <span className="font-mono font-bold text-indigo-600 text-base">₹{completedTx.amountInInr}.00 INR</span>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Points Deducted</span>
                <span className="font-mono font-bold text-slate-800">-{completedTx.points.toLocaleString()} PTS</span>
              </div>

              {completedTx.upiId && (
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">UPI ID</span>
                  <span className="font-mono text-slate-900 font-bold">{completedTx.upiId}</span>
                </div>
              )}

              {completedTx.utrNumber && (
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Bank UTR Ref No</span>
                  <span className="font-mono text-slate-700 text-[11px]">{completedTx.utrNumber}</span>
                </div>
              )}

              {completedTx.voucherCode && (
                <div className="bg-white border border-slate-300 rounded p-3 mt-2">
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">
                    Your Voucher Code
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-indigo-600 text-sm sm:text-base select-all">
                      {completedTx.voucherCode}
                    </span>
                    <button
                      onClick={() => copyToClipboard(completedTx.voucherCode!)}
                      className="px-2.5 py-1 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs flex items-center gap-1 font-bold rounded uppercase cursor-pointer"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                setCompletedTx(null);
                onClose();
              }}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest rounded"
            >
              Done & Return
            </button>
          </div>
        )}

      </div>
    </div>
  );

};
