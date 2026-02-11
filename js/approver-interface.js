// Approver Interface JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // DOM References
    const caseDetails = document.getElementById('case-details');
    const deviationDetails = document.getElementById('deviation-details');
    const riskAnalysisCard = document.getElementById('risk-analysis-card');
    const approvalActions = document.getElementById('approval-actions');
    const approveBtn = document.getElementById('approve-btn');
    const rejectBtn = document.getElementById('reject-btn');
    const autoDecisionBtn = document.getElementById('auto-decision-btn');
    const overrideBtn = document.getElementById('override-btn');
    const viewHistoryBtn = document.getElementById('view-history-btn');
    
    // Status elements
    const statusBadge = document.getElementById('status-badge');
    const autoDecisionDetails = document.getElementById('auto-decision-details');
    const riskIndicator = document.getElementById('risk-indicator');
    const profitabilityIndicator = document.getElementById('profitability-indicator');
    
    // Modal elements
    const riskModal = document.getElementById('risk-modal');
    const riskModalClose = document.getElementById('risk-modal-close');
    const historyModal = document.getElementById('history-modal');
    const historyModalClose = document.getElementById('history-modal-close');
    const approvalModal = document.getElementById('approval-modal');
    const rejectionModal = document.getElementById('rejection-modal');
    const confirmApproveBtn = document.getElementById('confirm-approve');
    const confirmRejectBtn = document.getElementById('confirm-reject');
    const cancelApproveBtn = document.getElementById('cancel-approve');
    const cancelRejectBtn = document.getElementById('cancel-reject');
    
    // Constants for the simulation
    const AUTO_APPROVAL_THRESHOLD_MIN = 11.0;
    const AUTO_APPROVAL_THRESHOLD_MAX = 12.0;
    const AUTO_REJECTION_THRESHOLD = 11.0;
    const FEE_AUTO_APPROVAL_PCT = 10;
    const FEE_REJECTION_PCT = 25;
    
    // Case data (would come from API in real implementation)
    const caseData = {
        status: 'pending', // pending, auto-approved, auto-rejected, approved, rejected
        roi: 11.5,
        originalRoi: 12.25,
        processingFee: 7200,
        originalProcessingFee: 8000,
        loginFee: 7500,
        originalLoginFee: 8000,
        riskLevel: 'medium', // low, medium, high
        customerCibil: 780,
        profitabilityImpact: -28000,
        yieldImpact: -0.05,
        reason: "Customer has a strong credit profile (CIBIL 780) with excellent repayment history. ROI reduction to 11.5% is justified due to competitor offers (HDFC at 11.25%) and customer's loyalty status. Fee adjustments aligned with customer's repeat business status and higher loan amount. This proposal maintains positive profitability while securing business against competitive pressure."
    };
    
    // Calculate if this should be auto-approved or auto-rejected
    function determineAutoDecision() {
        const roi = caseData.roi;
        const processingFeeReduction = ((caseData.originalProcessingFee - caseData.processingFee) / caseData.originalProcessingFee) * 100;
        const loginFeeReduction = ((caseData.originalLoginFee - caseData.loginFee) / caseData.originalLoginFee) * 100;
        const maxFeeReduction = Math.max(processingFeeReduction, loginFeeReduction);
        
        // Auto-rejection check
        if (roi < AUTO_REJECTION_THRESHOLD) {
            return 'auto-rejected';
        }
        
        if (maxFeeReduction > FEE_REJECTION_PCT) {
            return 'auto-rejected';
        }
        
        // Auto-approval check
        if (roi >= AUTO_APPROVAL_THRESHOLD_MIN && roi <= AUTO_APPROVAL_THRESHOLD_MAX && maxFeeReduction <= FEE_AUTO_APPROVAL_PCT) {
            return 'auto-approved';
        }
        
        // Default to manual review
        return 'pending';
    }
    
    // Update the interface based on case status
    function updateInterfaceByStatus() {
        const autoDecision = determineAutoDecision();
        let badgeClass = '';
        let badgeText = '';
        
        // Apply auto-decision if needed
        if (caseData.status === 'pending' && (autoDecision === 'auto-approved' || autoDecision === 'auto-rejected')) {
            if (autoDecisionDetails) {
                autoDecisionDetails.style.display = 'block';
                autoDecisionDetails.innerHTML = `
                    <div class="alert ${autoDecision === 'auto-approved' ? 'alert-success' : 'alert-danger'}">
                        <i class="fas ${autoDecision === 'auto-approved' ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                        <div>
                            <strong>${autoDecision === 'auto-approved' ? 'Auto-Approval Available' : 'Auto-Rejection Recommended'}</strong>
                            <p>
                                ${autoDecision === 'auto-approved' 
                                    ? 'This case meets all auto-approval criteria and can be automatically approved.' 
                                    : 'This case does not meet minimum requirements and should be rejected.'}
                            </p>
                            <p>
                                ${autoDecision === 'auto-approved' 
                                    ? `ROI of ${caseData.roi}% is within approved range (${AUTO_APPROVAL_THRESHOLD_MIN}%-${AUTO_APPROVAL_THRESHOLD_MAX}%).` 
                                    : `ROI of ${caseData.roi}% is below minimum threshold (${AUTO_REJECTION_THRESHOLD}%).`}
                            </p>
                        </div>
                    </div>
                `;
            }
            
            if (autoDecisionBtn) {
                autoDecisionBtn.textContent = autoDecision === 'auto-approved' ? 'Apply Auto-Approval' : 'Apply Auto-Rejection';
                autoDecisionBtn.className = `btn ${autoDecision === 'auto-approved' ? 'btn-success' : 'btn-danger'}`;
                autoDecisionBtn.style.display = 'block';
            }
            
            if (overrideBtn) {
                overrideBtn.style.display = 'block';
            }
        } else {
            if (autoDecisionDetails) {
                autoDecisionDetails.style.display = 'none';
            }
            
            if (autoDecisionBtn) {
                autoDecisionBtn.style.display = 'none';
            }
            
            if (overrideBtn) {
                overrideBtn.style.display = 'none';
            }
        }
        
        // Set badge and approval buttons based on status
        switch(caseData.status) {
            case 'pending':
                badgeClass = 'badge-warning';
                badgeText = 'Pending Approval';
                if (approveBtn) approveBtn.style.display = 'block';
                if (rejectBtn) rejectBtn.style.display = 'block';
                break;
            case 'auto-approved':
                badgeClass = 'badge-success';
                badgeText = 'Auto-Approved';
                if (approveBtn) approveBtn.style.display = 'none';
                if (rejectBtn) rejectBtn.style.display = 'none';
                break;
            case 'approved':
                badgeClass = 'badge-success';
                badgeText = 'Approved';
                if (approveBtn) approveBtn.style.display = 'none';
                if (rejectBtn) rejectBtn.style.display = 'none';
                break;
            case 'auto-rejected':
                badgeClass = 'badge-danger';
                badgeText = 'Auto-Rejected';
                if (approveBtn) approveBtn.style.display = 'none';
                if (rejectBtn) rejectBtn.style.display = 'none';
                break;
            case 'rejected':
                badgeClass = 'badge-danger';
                badgeText = 'Rejected';
                if (approveBtn) approveBtn.style.display = 'none';
                if (rejectBtn) rejectBtn.style.display = 'none';
                break;
        }
        
        // Update status badge
        if (statusBadge) {
            statusBadge.className = `badge ${badgeClass}`;
            statusBadge.textContent = badgeText;
        }
        
        // Update risk indicator
        if (riskIndicator) {
            let riskBadgeClass = '';
            switch(caseData.riskLevel) {
                case 'low':
                    riskBadgeClass = 'badge-success';
                    break;
                case 'medium':
                    riskBadgeClass = 'badge-warning';
                    break;
                case 'high':
                    riskBadgeClass = 'badge-danger';
                    break;
            }
            
            riskIndicator.className = `badge ${riskBadgeClass}`;
            riskIndicator.textContent = caseData.riskLevel.charAt(0).toUpperCase() + caseData.riskLevel.slice(1);
        }
        
        // Update profitability indicator
        if (profitabilityIndicator) {
            if (caseData.profitabilityImpact >= 0) {
                profitabilityIndicator.className = 'badge badge-success';
                profitabilityIndicator.textContent = 'Positive';
            } else if (caseData.profitabilityImpact > -30000) {
                profitabilityIndicator.className = 'badge badge-warning';
                profitabilityIndicator.textContent = 'Moderate Impact';
            } else {
                profitabilityIndicator.className = 'badge badge-danger';
                profitabilityIndicator.textContent = 'Significant Impact';
            }
        }
    }
    
    // Event Handlers
    if (riskAnalysisCard) {
        riskAnalysisCard.addEventListener('click', function() {
            if (riskModal) {
                riskModal.classList.add('active');
            }
        });
    }
    
    if (riskModalClose) {
        riskModalClose.addEventListener('click', function() {
            if (riskModal) {
                riskModal.classList.remove('active');
            }
        });
    }
    
    if (viewHistoryBtn) {
        viewHistoryBtn.addEventListener('click', function() {
            if (historyModal) {
                historyModal.classList.add('active');
            }
        });
    }
    
    if (historyModalClose) {
        historyModalClose.addEventListener('click', function() {
            if (historyModal) {
                historyModal.classList.remove('active');
            }
        });
    }
    
    if (approveBtn) {
        approveBtn.addEventListener('click', function() {
            if (approvalModal) {
                approvalModal.classList.add('active');
            }
        });
    }
    
    if (rejectBtn) {
        rejectBtn.addEventListener('click', function() {
            if (rejectionModal) {
                rejectionModal.classList.add('active');
            }
        });
    }
    
    if (confirmApproveBtn) {
        confirmApproveBtn.addEventListener('click', function() {
            caseData.status = 'approved';
            updateInterfaceByStatus();
            
            if (approvalModal) {
                approvalModal.classList.remove('active');
            }
            
            alert('Case has been approved successfully!');
        });
    }
    
    if (confirmRejectBtn) {
        confirmRejectBtn.addEventListener('click', function() {
            caseData.status = 'rejected';
            updateInterfaceByStatus();
            
            if (rejectionModal) {
                rejectionModal.classList.remove('active');
            }
            
            alert('Case has been rejected.');
        });
    }
    
    if (cancelApproveBtn) {
        cancelApproveBtn.addEventListener('click', function() {
            if (approvalModal) {
                approvalModal.classList.remove('active');
            }
        });
    }
    
    if (cancelRejectBtn) {
        cancelRejectBtn.addEventListener('click', function() {
            if (rejectionModal) {
                rejectionModal.classList.remove('active');
            }
        });
    }
    
    if (autoDecisionBtn) {
        autoDecisionBtn.addEventListener('click', function() {
            const autoDecision = determineAutoDecision();
            caseData.status = autoDecision;
            updateInterfaceByStatus();
            
            alert(`Case has been ${autoDecision === 'auto-approved' ? 'automatically approved' : 'automatically rejected'}.`);
        });
    }
    
    if (overrideBtn) {
        overrideBtn.addEventListener('click', function() {
            alert('Override initiated. You can now manually approve or reject this case regardless of auto-decision recommendations.');
            
            // Hide auto-decision elements
            if (autoDecisionDetails) {
                autoDecisionDetails.style.display = 'none';
            }
            
            if (autoDecisionBtn) {
                autoDecisionBtn.style.display = 'none';
            }
            
            if (overrideBtn) {
                overrideBtn.style.display = 'none';
            }
        });
    }
    
    // Initialize UI
    updateInterfaceByStatus();
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.classList.remove('active');
        }
    });
});