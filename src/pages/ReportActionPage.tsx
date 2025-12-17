import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getReportDetails, updateReportStatus } from '../api';
import { CheckCircle, Upload, FileText } from 'lucide-react';

interface Report {
  id: number;
  title: string;
  description: string;
  location: string;
  status: string;
  complaint_type: string;
  created_at: string;
  imageUrls?: string[];
  user: {
    id: number;
    username: string;
    email: string;
  };
  assigned_department?: {
    id: number;
    name: string;
  };
}

export default function ReportActionPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  // Form state
  const [agreed, setAgreed] = useState(false);
  const [personInCharge, setPersonInCharge] = useState('');
  const [signature, setSignature] = useState('');
  const [signatureType, setSignatureType] = useState<'typed' | 'drawn'>('typed');
  const [proofImages, setProofImages] = useState<File[]>([]);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    if (!token || !id) {
      navigate('/login');
      return;
    }
    loadReport();
  }, [id, token, user]);

  const loadReport = async () => {
    try {
      setLoading(true);
      const data = await getReportDetails(token!, parseInt(id!));
      setReport(data);
    } catch (err) {
      console.error('Failed to load report:', err);
      alert('Failed to load report');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setProofImages(Array.from(e.target.files));
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    if (canvasRef.current) {
      setSignature(canvasRef.current.toDataURL());
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setSignature('');
      }
    }
  };

  const handleAgreementSubmit = async () => {
    if (!agreed || !personInCharge || !signature) {
      alert('Please complete all required fields');
      return;
    }

    try {
      setSubmitting(true);
      await updateReportStatus(token!, report!.id, 'in_progress', {
        person_in_charge: personInCharge,
        signature: signature
      });
      alert('Report acknowledged successfully');
      navigate('/');
    } catch (err) {
      console.error('Failed to update report:', err);
      alert('Failed to update report');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCompletionSubmit = async () => {
    if (!personInCharge || !signature || proofImages.length === 0) {
      alert('Please complete all required fields and upload proof images');
      return;
    }

    try {
      setSubmitting(true);
      // TODO: Upload images first, then update status
      await updateReportStatus(token!, report!.id, 'resolved', {
        person_in_charge: personInCharge,
        signature: signature,
        completion_images: proofImages.map(f => f.name)
      });
      alert('Report marked as resolved');
      navigate('/');
    } catch (err) {
      console.error('Failed to complete report:', err);
      alert('Failed to complete report');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-main)] flex items-center justify-center">
        <div className="text-[var(--text-primary)] text-xl">Loading...</div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-[var(--bg-main)] flex items-center justify-center">
        <div className="text-[var(--text-primary)] text-xl">Report not found</div>
      </div>
    );
  }

  const isPending = report.status === 'open';
  const isInReview = report.status === 'in_progress';

  return (
    <div className="min-h-screen bg-[var(--bg-main)] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Report Details */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6 mb-6">
          <h1 className="text-3xl font-semibold text-[var(--text-primary)] mb-4">{report.title}</h1>
          <div className="space-y-2 text-[var(--text-secondary)]">
            <p><span className="font-semibold">Type:</span> {report.complaint_type}</p>
            <p><span className="font-semibold">Location:</span> {report.location || 'Not specified'}</p>
            <p><span className="font-semibold">Status:</span> <span className={`px-2 py-1 rounded-full text-xs ${
              report.status === 'resolved' ? 'bg-green-900/30 text-green-300' :
              report.status === 'in_progress' ? 'bg-blue-900/30 text-blue-300' :
              'bg-red-900/30 text-red-300'
            }`}>{report.status}</span></p>
            <p><span className="font-semibold">Submitted by:</span> {report.user.username}</p>
            <p className="mt-4"><span className="font-semibold">Description:</span></p>
            <p className="text-[var(--text-primary)]">{report.description}</p>
          </div>
        </div>

        {/* Action Form - Only for Admin/Authority */}
        {user && (user.role === 'admin' || user.role === 'authority') && (
          <>
            {/* STATE 1: Agreement Form (Pending Reports) */}
            {isPending && (
              <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6">
                <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6 flex items-center gap-2">
                  <CheckCircle size={24} />
                  Acknowledge Report
                </h2>

                {/* Agreement Checkbox */}
                <div className="mb-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-1 w-5 h-5 accent-[var(--accent-primary)]"
                    />
                    <span className="text-[var(--text-primary)]">
                      This department acknowledges responsibility for this report and commits to address it.
                    </span>
                  </label>
                </div>

                {/* Person in Charge */}
                <div className="mb-6">
                  <label className="block text-[var(--text-primary)] font-medium mb-2">
                    Person in Charge <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={personInCharge}
                    onChange={(e) => setPersonInCharge(e.target.value)}
                    className="w-full px-4 py-2 bg-[#020617] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]"
                    placeholder="Enter full name"
                  />
                </div>

                {/* Signature Section */}
                <div className="mb-6">
                  <label className="block text-[var(--text-primary)] font-medium mb-2">
                    Digital Signature <span className="text-red-500">*</span>
                  </label>
                  
                  <div className="flex gap-4 mb-4">
                    <button
                      onClick={() => setSignatureType('typed')}
                      className={`px-4 py-2 rounded-lg font-medium transition ${
                        signatureType === 'typed'
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'bg-[#020617] text-[var(--text-secondary)] border border-[var(--border-default)]'
                      }`}
                    >
                      Typed Signature
                    </button>
                    <button
                      onClick={() => setSignatureType('drawn')}
                      className={`px-4 py-2 rounded-lg font-medium transition ${
                        signatureType === 'drawn'
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'bg-[#020617] text-[var(--text-secondary)] border border-[var(--border-default)]'
                      }`}
                    >
                      Draw Signature
                    </button>
                  </div>

                  {signatureType === 'typed' ? (
                    <input
                      type="text"
                      value={signature}
                      onChange={(e) => setSignature(e.target.value)}
                      className="w-full px-4 py-2 bg-[#020617] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] focus:ring-2 focus:ring-[var(--accent-primary)] font-cursive text-2xl"
                      placeholder="Type your signature"
                      style={{ fontFamily: 'cursive' }}
                    />
                  ) : (
                    <div>
                      <canvas
                        ref={canvasRef}
                        width={600}
                        height={150}
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onMouseUp={stopDrawing}
                        onMouseLeave={stopDrawing}
                        className="w-full border-2 border-[var(--border-default)] rounded-lg bg-white cursor-crosshair"
                      />
                      <button
                        onClick={clearCanvas}
                        className="mt-2 px-4 py-2 bg-red-900/30 text-red-300 rounded-lg hover:bg-red-900/50 transition"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleAgreementSubmit}
                  disabled={submitting || !agreed || !personInCharge || !signature}
                  className="w-full bg-[var(--accent-primary)] text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Submitting...' : 'Submit Acknowledgment'}
                </button>
              </div>
            )}

            {/* STATE 2: Completion Form (In Review Reports) */}
            {isInReview && (
              <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6">
                <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6 flex items-center gap-2">
                  <FileText size={24} />
                  Mark as Resolved
                </h2>

                {/* Proof Images Upload */}
                <div className="mb-6">
                  <label className="block text-[var(--text-primary)] font-medium mb-2">
                    Upload Proof of Work Completion <span className="text-red-500">*</span>
                  </label>
                  <div className="border-2 border-dashed border-[var(--border-default)] rounded-lg p-6 text-center">
                    <Upload size={48} className="mx-auto mb-4 text-[var(--text-secondary)]" />
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                      id="proof-upload"
                    />
                    <label
                      htmlFor="proof-upload"
                      className="cursor-pointer text-[var(--accent-primary)] font-medium hover:opacity-80"
                    >
                      Click to upload images
                    </label>
                    {proofImages.length > 0 && (
                      <p className="mt-2 text-[var(--text-secondary)]">
                        {proofImages.length} file(s) selected
                      </p>
                    )}
                  </div>
                </div>

                {/* Person in Charge */}
                <div className="mb-6">
                  <label className="block text-[var(--text-primary)] font-medium mb-2">
                    Person in Charge <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={personInCharge}
                    onChange={(e) => setPersonInCharge(e.target.value)}
                    className="w-full px-4 py-2 bg-[#020617] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]"
                    placeholder="Enter full name"
                  />
                </div>

                {/* Signature Section */}
                <div className="mb-6">
                  <label className="block text-[var(--text-primary)] font-medium mb-2">
                    Digital Signature <span className="text-red-500">*</span>
                  </label>
                  
                  <div className="flex gap-4 mb-4">
                    <button
                      onClick={() => setSignatureType('typed')}
                      className={`px-4 py-2 rounded-lg font-medium transition ${
                        signatureType === 'typed'
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'bg-[#020617] text-[var(--text-secondary)] border border-[var(--border-default)]'
                      }`}
                    >
                      Typed Signature
                    </button>
                    <button
                      onClick={() => setSignatureType('drawn')}
                      className={`px-4 py-2 rounded-lg font-medium transition ${
                        signatureType === 'drawn'
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'bg-[#020617] text-[var(--text-secondary)] border border-[var(--border-default)]'
                      }`}
                    >
                      Draw Signature
                    </button>
                  </div>

                  {signatureType === 'typed' ? (
                    <input
                      type="text"
                      value={signature}
                      onChange={(e) => setSignature(e.target.value)}
                      className="w-full px-4 py-2 bg-[#020617] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] focus:ring-2 focus:ring-[var(--accent-primary)] font-cursive text-2xl"
                      placeholder="Type your signature"
                      style={{ fontFamily: 'cursive' }}
                    />
                  ) : (
                    <div>
                      <canvas
                        ref={canvasRef}
                        width={600}
                        height={150}
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onMouseUp={stopDrawing}
                        onMouseLeave={stopDrawing}
                        className="w-full border-2 border-[var(--border-default)] rounded-lg bg-white cursor-crosshair"
                      />
                      <button
                        onClick={clearCanvas}
                        className="mt-2 px-4 py-2 bg-red-900/30 text-red-300 rounded-lg hover:bg-red-900/50 transition"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleCompletionSubmit}
                  disabled={submitting || !personInCharge || !signature || proofImages.length === 0}
                  className="w-full bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Submitting...' : 'Mark as Resolved'}
                </button>
              </div>
            )}

            {/* Already Resolved */}
            {report.status === 'resolved' && (
              <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6 text-center">
                <CheckCircle size={64} className="mx-auto mb-4 text-green-400" />
                <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-2">Report Resolved</h2>
                <p className="text-[var(--text-secondary)]">This report has been marked as resolved.</p>
              </div>
            )}
          </>
        )}

        {/* Read-only view for citizens */}
        {user && user.role === 'citizen' && (
          <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6 text-center">
            <p className="text-[var(--text-secondary)]">You can view this report but cannot perform actions on it.</p>
          </div>
        )}
      </div>
    </div>
  );
}
