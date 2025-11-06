import { useState, useEffect } from 'react';
import { swapChainAPI } from '../api/client';
import { useToast } from '../components/ToastProvider';
import { useConfirm } from '../components/ConfirmProvider';
import './SwapChains.css';

interface ChainParticipant {
  id: string;
  userId: string;
  givesEventId: string;
  receivesEventId: string;
  hasAccepted: boolean;
  acceptedAt: string | null;
  user: {
    id: string;
    name: string;
    email: string;
    trustScore: number;
  };
}

interface SwapChain {
  id: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';
  createdAt: string;
  expiresAt: string;
  participants: ChainParticipant[];
}

function SwapChains() {
  const [chains, setChains] = useState<SwapChain[]>([]);
  const [potentialChains, setPotentialChains] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'active' | 'potential'>('active');
  const [processing, setProcessing] = useState<string | null>(null);
  const toast = useToast();
  const confirm = useConfirm();

  useEffect(() => {
    fetchChains();
  }, []);

  const fetchChains = async () => {
    try {
      setLoading(true);
      const [chainsData, potentialData] = await Promise.all([
        swapChainAPI.getUserChains(),
        swapChainAPI.findPotentialChains()
      ]);
      
      setChains(chainsData.chains || []);
      setPotentialChains(potentialData.chains || []);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load swap chains');
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptChain = async (chainId: string) => {
    try {
      setProcessing(chainId);
      await swapChainAPI.acceptChain(chainId);
      await fetchChains();
      toast.success('Swap chain accepted! Waiting for other participants...');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to accept swap chain');
    } finally {
      setProcessing(null);
    }
  };

  const handleRejectChain = async (chainId: string) => {
    const confirmed = await confirm.confirm({
      variant: 'danger',
      title: 'Reject Swap Chain?',
      message: 'Are you sure you want to reject this swap chain?',
      confirmText: 'Reject',
      cancelText: 'Cancel',
    });

    if (!confirmed) return;

    try {
      setProcessing(chainId);
      await swapChainAPI.rejectChain(chainId);
      await fetchChains();
      toast.success('Swap chain rejected successfully');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to reject swap chain');
    } finally {
      setProcessing(null);
    }
  };

  const handleCreateChain = async (participants: any[]) => {
    try {
      setProcessing('creating');
      await swapChainAPI.createChain(participants);
      await fetchChains();
      setActiveTab('active');
      toast.success('Swap chain created! Waiting for participants to accept...');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to create swap chain');
    } finally {
      setProcessing(null);
    }
  };

  const getTimeRemaining = (expiresAt: string): string => {
    const now = new Date().getTime();
    const expiry = new Date(expiresAt).getTime();
    const diff = expiry - now;

    if (diff < 0) return 'Expired';

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `${days} day${days > 1 ? 's' : ''} left`;
    }

    return `${hours}h ${minutes}m left`;
  };

  if (loading) {
    return (
      <div className="swap-chains-page">
        <div className="loading">Loading swap chains...</div>
      </div>
    );
  }

  return (
    <div className="swap-chains-page">
      <div className="page-header">
        <h1>🔄 Multi-Party Swaps</h1>
        <p>Participate in swap chains with 3 or more people</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'active' ? 'active' : ''}`}
          onClick={() => setActiveTab('active')}
        >
          Active Chains ({chains.length})
        </button>
        <button
          className={`tab ${activeTab === 'potential' ? 'active' : ''}`}
          onClick={() => setActiveTab('potential')}
        >
          Potential Chains ({potentialChains.length})
        </button>
      </div>

      {/* Active Chains Tab */}
      {activeTab === 'active' && (
        <div className="chains-container">
          {chains.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔄</div>
              <h3>No Active Swap Chains</h3>
              <p>You don't have any active swap chains yet. Check the "Potential Chains" tab to find opportunities!</p>
            </div>
          ) : (
            chains.map((chain) => (
              <div key={chain.id} className={`chain-card status-${chain.status.toLowerCase()}`}>
                <div className="chain-header">
                  <div>
                    <h3>
                      {chain.participants.length}-Person Swap Chain
                      <span className={`status-badge badge-${chain.status.toLowerCase()}`}>
                        {chain.status}
                      </span>
                    </h3>
                    <p className="chain-meta">
                      Created {new Date(chain.createdAt).toLocaleDateString()} • {getTimeRemaining(chain.expiresAt)}
                    </p>
                  </div>
                </div>

                <div className="participants-list">
                  {chain.participants.map((participant, index) => {
                    const nextParticipant = chain.participants[(index + 1) % chain.participants.length];
                    
                    return (
                      <div key={participant.id} className="participant-row">
                        <div className="participant-info">
                          <div className="participant-header">
                            <span className="participant-name">
                              {participant.user.name}
                              {participant.hasAccepted && <span className="check-mark">✓</span>}
                            </span>
                            <span className="trust-score">⭐ {participant.user.trustScore.toFixed(0)}</span>
                          </div>
                          <div className="swap-flow">
                            <span className="gives">Gives their slot</span>
                            <span className="arrow">→</span>
                            <span className="receives">Receives {nextParticipant.user.name}'s slot</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="acceptance-status">
                  <div className="acceptance-bar">
                    {chain.participants.map((p) => (
                      <div
                        key={p.id}
                        className={`acceptance-segment ${p.hasAccepted ? 'accepted' : 'pending'}`}
                        style={{ width: `${100 / chain.participants.length}%` }}
                        title={`${p.user.name}: ${p.hasAccepted ? 'Accepted' : 'Pending'}`}
                      />
                    ))}
                  </div>
                  <p className="acceptance-text">
                    {chain.participants.filter(p => p.hasAccepted).length} of {chain.participants.length} accepted
                  </p>
                </div>

                {chain.status === 'PENDING' && !chain.participants.find(p => p.userId === localStorage.getItem('userId'))?.hasAccepted && (
                  <div className="chain-actions">
                    <button
                      onClick={() => handleAcceptChain(chain.id)}
                      className="btn btn-primary"
                      disabled={processing === chain.id}
                    >
                      {processing === chain.id ? 'Processing...' : '✓ Accept Swap'}
                    </button>
                    <button
                      onClick={() => handleRejectChain(chain.id)}
                      className="btn btn-danger"
                      disabled={processing === chain.id}
                    >
                      ✗ Reject
                    </button>
                  </div>
                )}

                {chain.status === 'ACCEPTED' && (
                  <div className="success-message">
                    ✓ Swap chain completed successfully! Events have been swapped.
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Potential Chains Tab */}
      {activeTab === 'potential' && (
        <div className="chains-container">
          {potentialChains.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No Potential Chains Found</h3>
              <p>We couldn't find any multi-party swap opportunities at the moment. Try:</p>
              <ul className="suggestions">
                <li>Making more swap requests</li>
                <li>Marking more events as swappable</li>
                <li>Checking back later as other users create requests</li>
              </ul>
            </div>
          ) : (
            <>
              <div className="info-box">
                <h4>💡 About Potential Chains</h4>
                <p>
                  These are multi-party swap opportunities detected by analyzing the network of swap requests.
                  For example: You want Alice's slot, Alice wants Bob's slot, Bob wants your slot = 3-person chain!
                </p>
              </div>

              {potentialChains.map((chain, index) => (
                <div key={index} className="chain-card potential">
                  <div className="chain-header">
                    <h3>
                      {chain.participants.length}-Person Chain Opportunity
                      <span className="new-badge">NEW</span>
                    </h3>
                  </div>

                  <div className="participants-list">
                    {chain.participants.map((_participant: any, idx: number) => {
                      return (
                        <div key={idx} className="participant-row">
                          <div className="participant-info">
                            <div className="swap-flow">
                              <span className="gives">Person {idx + 1} gives their slot</span>
                              <span className="arrow">→</span>
                              <span className="receives">Receives Person {((idx + 1) % chain.participants.length) + 1}'s slot</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="chain-actions">
                    <button
                      onClick={() => handleCreateChain(chain.participants)}
                      className="btn btn-success"
                      disabled={processing === 'creating'}
                    >
                      {processing === 'creating' ? 'Creating...' : '🚀 Propose This Chain'}
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default SwapChains;
