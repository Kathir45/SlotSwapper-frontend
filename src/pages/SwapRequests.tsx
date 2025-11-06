import { useState, useEffect } from 'react';
import { swapAPI } from '../api/client';
import { SwapRequest, SwapRequestStatus } from '../types';
import { useToast } from '../components/ToastProvider';
import { useConfirm } from '../components/ConfirmProvider';
import './SwapRequests.css';

function SwapRequests() {
  const [incomingRequests, setIncomingRequests] = useState<SwapRequest[]>([]);
  const [outgoingRequests, setOutgoingRequests] = useState<SwapRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const toast = useToast();
  const confirm = useConfirm();

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const data = await swapAPI.getMySwapRequests();
      setIncomingRequests(data.incoming);
      setOutgoingRequests(data.outgoing);
      setError('');
    } catch (err: any) {
      setError('Failed to load swap requests');
    } finally {
      setLoading(false);
    }
  };

  const handleRespond = async (requestId: string, accept: boolean) => {
    const action = accept ? 'accept' : 'reject';
    const confirmed = await confirm.confirm({
      variant: accept ? 'success' : 'warning',
      title: `${action.charAt(0).toUpperCase() + action.slice(1)} Request?`,
      message: `Are you sure you want to ${action} this swap request?`,
      confirmText: action.charAt(0).toUpperCase() + action.slice(1),
      cancelText: 'Cancel',
    });

    if (!confirmed) return;

    try {
      await swapAPI.respondToSwapRequest(requestId, accept);
      toast.success(`Swap request ${accept ? 'accepted' : 'rejected'} successfully!`);
      fetchRequests();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to respond to swap request');
    }
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusBadgeClass = (status: SwapRequestStatus) => {
    switch (status) {
      case SwapRequestStatus.PENDING:
        return 'badge-pending';
      case SwapRequestStatus.ACCEPTED:
        return 'badge-swappable';
      case SwapRequestStatus.REJECTED:
        return 'badge-busy';
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading swap requests...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Swap Requests</h1>

      {error && <div className="error">{error}</div>}

      <div className="requests-section">
        <h2>Incoming Requests</h2>
        <p className="section-description">
          Other users want to swap with your slots
        </p>

        {incomingRequests.length === 0 ? (
          <div className="empty-state">
            <p>No incoming swap requests</p>
          </div>
        ) : (
          <div className="requests-grid">
            {incomingRequests.map((request) => (
              <div key={request.id} className="request-card card">
                <div className="request-header">
                  <h3>Swap Request</h3>
                  <span
                    className={`badge ${getStatusBadgeClass(request.status)}`}
                  >
                    {request.status}
                  </span>
                </div>
                <div className="request-info">
                  <p>
                    <strong>From:</strong> {request.requester?.name}
                  </p>
                  <div className="swap-breakdown">
                    <div className="swap-slot">
                      <p className="swap-label">They offer:</p>
                      <p className="slot-title">{request.mySlot?.title}</p>
                      <p className="slot-time">
                        {formatDateTime(request.mySlot?.startTime || '')} -{' '}
                        {formatDateTime(request.mySlot?.endTime || '')}
                      </p>
                    </div>
                    <div className="swap-arrow">↔</div>
                    <div className="swap-slot">
                      <p className="swap-label">For your:</p>
                      <p className="slot-title">{request.theirSlot?.title}</p>
                      <p className="slot-time">
                        {formatDateTime(request.theirSlot?.startTime || '')} -{' '}
                        {formatDateTime(request.theirSlot?.endTime || '')}
                      </p>
                    </div>
                  </div>
                </div>
                {request.status === SwapRequestStatus.PENDING && (
                  <div className="request-actions">
                    <button
                      onClick={() => handleRespond(request.id, true)}
                      className="btn btn-success"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleRespond(request.id, false)}
                      className="btn btn-danger"
                    >
                      Reject
                    </button>
                  </div>
                )}
                {request.status !== SwapRequestStatus.PENDING && (
                  <div className="request-status">
                    <p>
                      Request {request.status.toLowerCase()} on{' '}
                      {formatDateTime(request.updatedAt)}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="requests-section">
        <h2>Outgoing Requests</h2>
        <p className="section-description">
          Swap requests you've sent to other users
        </p>

        {outgoingRequests.length === 0 ? (
          <div className="empty-state">
            <p>No outgoing swap requests</p>
          </div>
        ) : (
          <div className="requests-grid">
            {outgoingRequests.map((request) => (
              <div key={request.id} className="request-card card">
                <div className="request-header">
                  <h3>Swap Request</h3>
                  <span
                    className={`badge ${getStatusBadgeClass(request.status)}`}
                  >
                    {request.status}
                  </span>
                </div>
                <div className="request-info">
                  <p>
                    <strong>To:</strong> {request.receiver?.name}
                  </p>
                  <div className="swap-breakdown">
                    <div className="swap-slot">
                      <p className="swap-label">You offered:</p>
                      <p className="slot-title">{request.mySlot?.title}</p>
                      <p className="slot-time">
                        {formatDateTime(request.mySlot?.startTime || '')} -{' '}
                        {formatDateTime(request.mySlot?.endTime || '')}
                      </p>
                    </div>
                    <div className="swap-arrow">↔</div>
                    <div className="swap-slot">
                      <p className="swap-label">For their:</p>
                      <p className="slot-title">{request.theirSlot?.title}</p>
                      <p className="slot-time">
                        {formatDateTime(request.theirSlot?.startTime || '')} -{' '}
                        {formatDateTime(request.theirSlot?.endTime || '')}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="request-status">
                  <p>
                    {request.status === SwapRequestStatus.PENDING
                      ? 'Waiting for response...'
                      : `Request ${request.status.toLowerCase()} on ${formatDateTime(
                          request.updatedAt
                        )}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SwapRequests;
