// RM Interface JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // References to DOM elements
    const roiInput = document.getElementById('roi-input');
    const processingFeeInput = document.getElementById('processing-fee-input');
    const loginFeeInput = document.getElementById('login-fee-input');
    const remarkField = document.getElementById('remark');
    const aiSuggestion = document.getElementById('ai-suggestion');
    
    // Status indicators
    const autoApprovalNotice = document.getElementById('auto-approval-notice');
    const autoRejectionNotice = document.getElementById('auto-rejection-notice');
    const manualReviewNotice = document.getElementById('manual-review-notice');
    
    // Bottom indicators
    const autoApproveBtn = document.getElementById('auto-approve-btn');
    const submitBtn = document.getElementById('submit-btn');
    const approvalIndicator = document.getElementById('approval-indicator');
    
    // Impact analysis elements
    const profitabilityImpact = document.getElementById('profitability-impact');
    const incentiveImpact = document.getElementById('incentive-impact');
    const yieldImpact = document.getElementById('yield-impact');
    const emiValue = document.getElementById('emi-value');
    const conversionImpact = document.getElementById('conversion-impact');
    
    // Fee impact elements
    const processingFeeImpact = document.getElementById('processing-fee-impact');
    const loginFeeImpact = document.getElementById('login-fee-impact');
    const totalFeeImpact = document.getElementById('total-fee-impact');
    
    // Constants
    const ORIGINAL_ROI = 12.25;
    const ORIGINAL_PROCESSING_FEE = 8000;
    const ORIGINAL_LOGIN_FEE = 8000;
    
    // Auto-approval thresholds
    const ROI_AUTO_APPROVE_MIN = 11.0;
    const ROI_AUTO_APPROVE_MAX = 12.0;
    const ROI_AUTO_REJECT = 11.0;
    const FEE_AUTO_APPROVE_PCT = 10; // Up to 10% reduction
    const FEE_REVIEW_PCT_MIN = 10;    // 10-25% reduction needs review
    const FEE_REVIEW_PCT_MAX = 25;
    const FEE_AUTO_REJECT_PCT = 25;   // >25% reduction auto-rejected
    
    // Initialize with starting values
    let currentROI = ORIGINAL_ROI;
    let currentProcessingFee = ORIGINAL_PROCESSING_FEE;
    let currentLoginFee = ORIGINAL_LOGIN_FEE;
    
    // Function to update approval status based on current values
    function updateApprovalStatus() {
        // Calculate fee reduction percentages
        const processingFeeReductionPct = ((ORIGINAL_PROCESSING_FEE - currentProcessingFee) / ORIGINAL_PROCESSING_FEE) * 100;
        const loginFeeReductionPct = ((ORIGINAL_LOGIN_FEE - currentLoginFee) / ORIGINAL_LOGIN_FEE) * 100;
        const maxFeeReductionPct = Math.max(processingFeeReductionPct, loginFeeReductionPct);
        
        // Hide all notices first
        if (autoApprovalNotice) autoApprovalNotice.style.display = 'none';
        if (autoRejectionNotice) autoRejectionNotice.style.display = 'none';
        if (manualReviewNotice) manualReviewNotice.style.display = 'none';
        
        // Hide all bottom indicators
        if (autoApproveBtn) autoApproveBtn.style.display = 'none';
        if (approvalIndicator) {
            approvalIndicator.style.display = 'none';
            approvalIndicator.className = 'approval-indicator';
        }
        
        // Check ROI first - Auto-reject has priority
        if (currentROI < ROI_AUTO_REJECT) {
            // Auto-rejection due to ROI below threshold
            if (autoRejectionNotice) autoRejectionNotice.style.display = 'flex';
            if (approvalIndicator) {
                approvalIndicator.style.display = 'flex';
                approvalIndicator.classList.add('auto-reject');
                approvalIndicator.innerHTML = `
                    <div style="width: 24px; height: 24px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 10px;">
                        <i class="fas fa-times"></i>
                    </div>
                    <div>
                        <div>AUTO-REJECTION ZONE</div>
                        <div style="font-size: 12px; opacity: 0.9;">ROI below minimum threshold (${ROI_AUTO_REJECT}%)</div>
                    </div>
                `;
            }
            return;
        }
        
        // Check fee reductions for auto-rejection
        if (maxFeeReductionPct > FEE_AUTO_REJECT_PCT) {
            // Auto-rejection due to excessive fee reduction
            if (autoRejectionNotice) autoRejectionNotice.style.display = 'flex';
            if (approvalIndicator) {
                approvalIndicator.style.display = 'flex';
                approvalIndicator.classList.add('auto-reject');
                approvalIndicator.innerHTML = `
                    <div style="width: 24px; height: 24px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 10px;">
                        <i class="fas fa-times"></i>
                    </div>
                    <div>
                        <div>AUTO-REJECTION ZONE</div>
                        <div style="font-size: 12px; opacity: 0.9;">Fee reduction exceeds ${FEE_AUTO_REJECT_PCT}%</div>
                    </div>
                `;
            }
            return;
        }
        
        // Check for fee review zone
        if (maxFeeReductionPct > FEE_REVIEW_PCT_MIN) {
            // Manual review needed due to fee reduction
            if (manualReviewNotice) manualReviewNotice.style.display = 'flex';
            if (approvalIndicator) {
                approvalIndicator.style.display = 'flex';
                approvalIndicator.classList.add('manual-review');
                approvalIndicator.innerHTML = `
                    <div style="width: 24px; height: 24px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 10px;">
                        <i class="fas fa-user"></i>
                    </div>
                    <div>
                        <div>MANUAL REVIEW ZONE</div>
                        <div style="font-size: 12px; opacity: 0.9;">Fee reduction requires manager approval</div>
                    </div>
                `;
            }
            return;
        }
        
        // Check ROI for auto-approval zone
        if (currentROI >= ROI_AUTO_APPROVE_MIN && currentROI <= ROI_AUTO_APPROVE_MAX) {
            // Auto-approval zone
            if (autoApprovalNotice) autoApprovalNotice.style.display = 'flex';
            if (autoApproveBtn) autoApproveBtn.style.display = 'block';
            if (approvalIndicator) {
                approvalIndicator.style.display = 'flex';
                approvalIndicator.classList.add('auto-approve');
                approvalIndicator.innerHTML = `
                    <div style="width: 24px; height: 24px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 10px;">
                        <i class="fas fa-check"></i>
                    </div>
                    <div>
                        <div>AUTO-APPROVAL ZONE</div>
                        <div style="font-size: 12px; opacity: 0.9;">This modification is eligible for auto-approval</div>
                    </div>
                `;
            }
            return;
        }
        
        // If we got here, it's in manual review zone
        if (manualReviewNotice) manualReviewNotice.style.display = 'flex';
        if (approvalIndicator) {
            approvalIndicator.style.display = 'flex';
            approvalIndicator.classList.add('manual-review');
            approvalIndicator.innerHTML = `
                <div style="width: 24px; height: 24px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 10px;">
                    <i class="fas fa-user"></i>
                </div>
                <div>
                    <div>MANUAL REVIEW ZONE</div>
                    <div style="font-size: 12px; opacity: 0.9;">This modification requires manager review</div>
                </div>
            `;
        }
    }
    
    // Function to update ROI impact analysis
    function updateROIImpact() {
        const roiDiff = currentROI - ORIGINAL_ROI;
        
        // Calculate impacts based on ROI change
        // Simplified calculations for demo purposes
        const profitabilityChange = Math.round(-35000 * (roiDiff / -0.75)); // Approx ₹35K impact per 0.75% ROI reduction
        const incentiveChange = Math.round(-1200 * (roiDiff / -0.75)); // Approx ₹1.2K incentive impact per 0.75% ROI reduction
        const yieldChange = (roiDiff / 15).toFixed(2); // Yield impact as percentage
        
        // Calculate EMI change
        const loanAmount = 750000;
        const tenure = 5 * 12; // 5 years in months
        const originalMonthlyRate = ORIGINAL_ROI / 100 / 12;
        const newMonthlyRate = currentROI / 100 / 12;
        
        const originalEMI = loanAmount * originalMonthlyRate * Math.pow(1 + originalMonthlyRate, tenure) / (Math.pow(1 + originalMonthlyRate, tenure) - 1);
        const newEMI = loanAmount * newMonthlyRate * Math.pow(1 + newMonthlyRate, tenure) / (Math.pow(1 + newMonthlyRate, tenure) - 1);
        const emiChange = Math.round(newEMI - originalEMI);
        
        // Calculate conversion impact - higher probability with lower rates
        const conversionChange = Math.round(15 * (roiDiff / -0.75)); // Approx 15% increase per 0.75% ROI reduction
        
        // Update UI
        if (profitabilityImpact) {
            profitabilityImpact.textContent = profitabilityChange === 0 ? '₹0' : (profitabilityChange > 0 ? '+' : '') + '₹' + profitabilityChange.toLocaleString();
            profitabilityImpact.className = 'impact-value ' + (profitabilityChange > 0 ? 'impact-positive' : profitabilityChange < 0 ? 'impact-negative' : 'impact-neutral');
        }
        
        if (incentiveImpact) {
            incentiveImpact.textContent = incentiveChange === 0 ? '₹0' : (incentiveChange > 0 ? '+' : '') + '₹' + incentiveChange.toLocaleString();
            incentiveImpact.className = 'impact-value ' + (incentiveChange > 0 ? 'impact-positive' : incentiveChange < 0 ? 'impact-negative' : 'impact-neutral');
        }
        
        if (yieldImpact) {
            yieldImpact.textContent = yieldChange === '0.00' ? '0.00%' : (yieldChange > 0 ? '+' : '') + yieldChange + '%';
            yieldImpact.className = 'impact-value ' + (yieldChange > 0 ? 'impact-positive' : yieldChange < 0 ? 'impact-negative' : 'impact-neutral');
        }
        
        if (emiValue) {
            emiValue.textContent = '₹' + Math.round(newEMI).toLocaleString() + '/month';
            if (emiChange !== 0) {
                emiValue.textContent += ` (${emiChange > 0 ? '+' : ''}₹${emiChange.toLocaleString()})`;
            }
        }
        
        if (conversionImpact) {
            conversionImpact.textContent = conversionChange === 0 ? '0%' : (conversionChange > 0 ? '+' : '') + conversionChange + '%';
            conversionImpact.className = 'impact-value ' + (conversionChange > 0 ? 'impact-positive' : conversionChange < 0 ? 'impact-negative' : 'impact-neutral');
        }
    }
    
    // Function to update fee impact analysis
    function updateFeeImpact() {
        const processingFeeDiff = currentProcessingFee - ORIGINAL_PROCESSING_FEE;
        const loginFeeDiff = currentLoginFee - ORIGINAL_LOGIN_FEE;
        const totalFeeDiff = processingFeeDiff + loginFeeDiff;
        
        // Calculate conversion impact - slightly higher probability with lower fees
        const processingFeeReductionPct = ((ORIGINAL_PROCESSING_FEE - currentProcessingFee) / ORIGINAL_PROCESSING_FEE) * 100;
        const loginFeeReductionPct = ((ORIGINAL_LOGIN_FEE - currentLoginFee) / ORIGINAL_LOGIN_FEE) * 100;
        const avgFeeReductionPct = (processingFeeReductionPct + loginFeeReductionPct) / 2;
        
        // Approximate conversion increase: 0.5% per 1% fee reduction
        const conversionIncrease = Math.round(avgFeeReductionPct * 0.5);
        
        // Update UI
        if (processingFeeImpact) {
            processingFeeImpact.textContent = processingFeeDiff === 0 ? '₹0' : (processingFeeDiff > 0 ? '+' : '') + '₹' + processingFeeDiff.toLocaleString();
            processingFeeImpact.className = 'impact-value ' + (processingFeeDiff > 0 ? 'impact-positive' : processingFeeDiff < 0 ? 'impact-negative' : 'impact-neutral');
        }
        
        if (loginFeeImpact) {
            loginFeeImpact.textContent = loginFeeDiff === 0 ? '₹0' : (loginFeeDiff > 0 ? '+' : '') + '₹' + loginFeeDiff.toLocaleString();
            loginFeeImpact.className = 'impact-value ' + (loginFeeDiff > 0 ? 'impact-positive' : loginFeeDiff < 0 ? 'impact-negative' : 'impact-neutral');
        }
        
        if (totalFeeImpact) {
            totalFeeImpact.textContent = totalFeeDiff === 0 ? '₹0' : (totalFeeDiff > 0 ? '+' : '') + '₹' + totalFeeDiff.toLocaleString();
            totalFeeImpact.className = 'impact-value ' + (totalFeeDiff > 0 ? 'impact-positive' : totalFeeDiff < 0 ? 'impact-negative' : 'impact-neutral');
            
            // Update conversion probability from fee impact
            if (conversionImpact) {
                const conversionText = conversionIncrease === 0 ? '0%' : (conversionIncrease > 0 ? '+' : '') + conversionIncrease + '%';
                // Only update if it's not already showing a different value from ROI impact
                if (conversionImpact.textContent === '0%') {
                    conversionImpact.textContent = conversionText;
                    conversionImpact.className = 'impact-value ' + (conversionIncrease > 0 ? 'impact-positive' : conversionIncrease < 0 ? 'impact-negative' : 'impact-neutral');
                }
            }
        }
    }
    
    // Event Listeners
    if (roiInput) {
        roiInput.addEventListener('input', function() {
            // Update current ROI value
            currentROI = parseFloat(this.value) || ORIGINAL_ROI;
            
            // Update approval status and impact analysis
            updateROIImpact();
            updateApprovalStatus();
        });
    }
    
    if (processingFeeInput) {
        processingFeeInput.addEventListener('input', function() {
            // Update current processing fee value
            currentProcessingFee = parseInt(this.value) || ORIGINAL_PROCESSING_FEE;
            
            // Update approval status and impact analysis
            updateFeeImpact();
            updateApprovalStatus();
        });
    }
    
    if (loginFeeInput) {
        loginFeeInput.addEventListener('input', function() {
            // Update current login fee value
            currentLoginFee = parseInt(this.value) || ORIGINAL_LOGIN_FEE;
            
            // Update approval status and impact analysis
            updateFeeImpact();
            updateApprovalStatus();
        });
    }
    
    // AI Suggestion for remarks
    if (aiSuggestion && remarkField) {
        aiSuggestion.addEventListener('click', function() {
            // Generate contextual remark based on current values
            let remark = "Customer has a strong credit profile (CIBIL 780) with excellent repayment history. ";
            
            if (currentROI < ORIGINAL_ROI) {
                remark += `ROI reduction to ${currentROI}% is justified due to competitor offers (HDFC at ${(currentROI - 0.25).toFixed(2)}%) and customer's loyalty status. `;
            }
            
            if (currentProcessingFee < ORIGINAL_PROCESSING_FEE || currentLoginFee < ORIGINAL_LOGIN_FEE) {
                remark += "Fee adjustments aligned with customer's repeat business status and higher loan amount. ";
            }
            
            remark += "This proposal maintains positive profitability while securing business against competitive pressure.";
            
            // Set the remark field
            remarkField.value = remark;
        });
    }
    
    // Button actions
    if (autoApproveBtn) {
        autoApproveBtn.addEventListener('click', function() {
            alert('Auto-approval initiated. Loan modification has been automatically approved!');
        });
    }
    
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            alert('Loan modification submitted for approval. The approver will review your request.');
        });
    }
    
    // Initialize the interface
    updateROIImpact();
    updateFeeImpact();
    updateApprovalStatus();
});