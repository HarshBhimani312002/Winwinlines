<!-- <template>
    <breadCrumb/>
</template>

<script>
import breadCrumb from '../components/topSection/topSection.vue'
export default {
    components: {
        breadCrumb
    },
    data(){
        return{

        }
    }
}
</script> -->

<template>
    <div>
        <breadCrumb />

        <section class="tracking-section">
            <div class="container">
                <!-- Search Header & Input -->
                <div class="search-box-wrapper">
                    <div class="search-info">
                        <h2 class="tracking-title">Container Tracking</h2>
                        <p class="tracking-subtitle">
                            Enter a container number to see its route and latest movement.
                        </p>
                        <!-- <p class="test-hint">
                            Test containers:
                            <span class="demo-chip" @click="quickSearch('DEMO1234567')">DEMO1234567</span>
                            and
                            <span class="demo-chip" @click="quickSearch('DEMO7654321')">DEMO7654321</span>
                        </p> -->
                    </div>

                    <form class="search-form" @submit.prevent="trackContainer">
                        <input v-model="containerInput" type="text" placeholder="Container number" maxlength="11"
                            class="tracking-input" />
                        <button type="submit" class="tracking-btn" :disabled="loading">
                            {{ loading ? 'Tracking...' : 'Track' }}
                        </button>
                    </form>
                </div>

                <!-- Error Message -->
                <div v-if="errorMessage" class="error-banner">
                    {{ errorMessage }}
                </div>

                <!-- Tracking Result Card -->
                <div v-if="trackingData" class="result-panel">
                    <!-- Top Summary -->
                    <div class="panel-top">
                        <div class="container-details">
                            <span class="small-label">Tracking container</span>
                            <h1 class="container-number">{{ trackingData.container.number }}</h1>
                            <p class="meta-text" v-if="trackingData.currentShipment.blNumber">
                                Bill of lading <strong>{{ trackingData.currentShipment.blNumber }}</strong>
                            </p>
                            <p class="meta-text">
                                WinWin &bull; {{ trackingData.container.size }} ft &bull; {{
                                    trackingData.container.equipmentType }}
                            </p>
                        </div>

                        <div class="status-highlight-card">
                            <div class="latest-badge">
                                <span class="dot"></span>
                                Latest update, {{
                                    formatDate(trackingData.currentShipment.latestRecordedStage.actualDate) }}
                            </div>
                            <h3>
                                {{ trackingData.currentShipment.latestRecordedStage.label }}
                            </h3>
                            <p>
                                Current status: <strong>{{ formatStatus(trackingData.currentShipment.status) }}</strong>
                            </p>
                        </div>
                    </div>

                    <!-- Route & Progress Bar -->
                    <div class="route-section">
                        <div class="route-endpoints">
                            <div class="port-box">
                                <span class="small-label">Origin</span>
                                <h4>{{ getOrigin(trackingData.currentShipment.route) }}</h4>
                            </div>
                            <div class="voyage-box" v-if="getCurrentVoyage(trackingData.currentShipment.stages)">
                                <span>{{ getCurrentVoyage(trackingData.currentShipment.stages) }}</span>
                            </div>
                            <div class="port-box text-right">
                                <span class="small-label">Destination</span>
                                <h4>{{ getDestination(trackingData.currentShipment.route) }}</h4>
                            </div>
                        </div>

                        <!-- Visual Step Progress -->
                        <div class="progress-track">
                            <div v-for="stage in trackingData.currentShipment.stages" :key="stage.id"
                                class="progress-step" :class="{
                                    completed: stage.state === 'recorded',
                                    current: isLatestStage(stage)
                                }">
                                <div class="step-circle">
                                    <span v-if="isLatestStage(stage)">&#9972;</span>
                                </div>
                                <span class="step-label">{{ stage.label }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Container Moves Timeline -->
                    <div class="moves-section">
                        <div class="moves-header">
                            <h3>Container moves</h3>
                            <span class="moves-count">
                                {{ completedCount }} of {{ trackingData.currentShipment.stages.length }} complete
                            </span>
                        </div>

                        <div class="moves-list">
                            <div v-for="stage in trackingData.currentShipment.stages" :key="stage.id" class="move-row">
                                <div class="move-date">
                                    {{ stage.actualDate ? formatDate(stage.actualDate) : 'Pending' }}
                                </div>

                                <div class="move-info">
                                    <div class="move-title-row">
                                        <span class="status-indicator" :class="{
                                            recorded: stage.state === 'recorded',
                                            current: isLatestStage(stage)
                                        }"></span>
                                        <strong>{{ stage.label }}</strong>
                                        <span v-if="isLatestStage(stage)" class="current-pill">Current move</span>
                                    </div>
                                    <p class="move-location">
                                        {{ stage.port || stage.location }}
                                        <span v-if="stage.vessel"> &bull; {{ stage.vessel }}</span>
                                        <span v-if="stage.voyage"> &bull; Voyage {{ stage.voyage }}</span>
                                    </p>
                                    <p v-if="stage.estimate && stage.estimate.date" class="move-estimate">
                                        Estimated arrival &bull; {{ formatDate(stage.estimate.date) }}
                                    </p>
                                </div>

                                <div class="move-code">
                                    {{ stage.code }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script>
import breadCrumb from '../components/topSection/topSection.vue'
import localExportData from '../data/local_export.json'
import icdLocalExportData from '../data/icd_local_export.json'

// LIVE API AAVE TYARE AA FALSE KARVU ANE PROXY URL MUKVO
const USE_MOCK_DATA = false
const API_PROXY_URL = '/api/v1/tracking/containers'

export default {
    name: 'TrackingView',
    components: {
        breadCrumb
    },
    data() {
        return {
            containerInput: '',
            trackingData: null,
            loading: false,
            errorMessage: ''
        }
    },
    computed: {
        completedCount() {
            if (!this.trackingData || !this.trackingData.currentShipment) return 0
            return this.trackingData.currentShipment.stages.filter(s => s.state === 'recorded').length
        }
    },
    methods: {
        quickSearch(code) {
            this.containerInput = code
            this.trackContainer()
        },
        async trackContainer() {
            this.errorMessage = ''
            const cleaned = this.containerInput.trim().toUpperCase()
            this.containerInput = cleaned

            // Validation: 4 letters + 7 digits
            const validPattern = /^[A-Z]{4}[0-9]{7}$/
            if (!validPattern.test(cleaned)) {
                this.trackingData = null
                this.errorMessage = 'Please enter a valid container number (4 letters + 7 digits, e.g., DEMO1234567).'
                return
            }

            this.loading = true

            try {
                if (USE_MOCK_DATA) {
                    // Simulate 1 second API response
                    await new Promise(resolve => setTimeout(resolve, 800))

                    if (cleaned === 'DEMO1234567') {
                        this.trackingData = localExportData
                    } else if (cleaned === 'DEMO7654321') {
                        this.trackingData = icdLocalExportData
                    } else {
                        this.trackingData = null
                        this.errorMessage = `No tracking record found for container ${cleaned}. Try DEMO1234567 or DEMO7654321.`
                    }
                } else {
                    // Live Proxy API Call
                    const response = await fetch(`${API_PROXY_URL}/${cleaned}`, {
                        method: 'GET',
                        headers: {
                            'Accept': 'application/json'
                        }
                    })
                    if (!response.ok) {
                        throw new Error('Container not found or service unavailable.')
                    }
                    this.trackingData = await response.json()
                }
            } catch (err) {
                this.trackingData = null
                this.errorMessage = err.message || 'Unable to fetch tracking details.'
            } finally {
                this.loading = false
            }
        },
        getOrigin(route) {
            if (!route || !route.length) return '-'
            const origin = route.find(r => r.role === 'origin')
            return origin ? origin.name : route[0].name
        },
        getDestination(route) {
            if (!route || !route.length) return '-'
            const dest = route.find(r => r.role === 'destination')
            return dest ? dest.name : route[route.length - 1].name
        },
        getCurrentVoyage(stages) {
            if (!stages) return ''
            const withVoyage = [...stages].reverse().find(s => s.voyage)
            return withVoyage ? `Voyage ${withVoyage.voyage}` : ''
        },
        isLatestStage(stage) {
            if (!this.trackingData || !this.trackingData.currentShipment.latestRecordedStage) return false
            return stage.code === this.trackingData.currentShipment.latestRecordedStage.code
        },
        formatStatus(status) {
            if (!status) return ''
            return status.replace(/_/g, ' ').toUpperCase()
        },
        formatDate(dateStr) {
            if (!dateStr) return ''
            const date = new Date(dateStr)
            if (isNaN(date.getTime())) return dateStr
            return date.toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            })
        }
    }
}
</script>

<style scoped>
.tracking-section {
    padding: 50px 0 70px;
    background-color: #f8f9fb;
}

.search-box-wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
    background: #ffffff;
    padding: 30px;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    margin-bottom: 25px;
}

.tracking-title {
    color: #2f2c79;
    font-weight: 700;
    font-size: 32px;
    margin-bottom: 6px;
}

.tracking-subtitle {
    color: #4a5568;
    margin-bottom: 8px;
}

.test-hint {
    font-size: 13px;
    color: #718096;
    margin: 0;
}

.demo-chip {
    color: #2f2c79;
    font-weight: 600;
    text-decoration: underline;
    cursor: pointer;
}

.search-form {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.tracking-input {
    padding: 12px 16px;
    border: 1px solid #cbd5e0;
    border-radius: 8px;
    font-size: 15px;
    min-width: 260px;
    text-transform: uppercase;
}

.tracking-btn {
    background-color: #2f2c79;
    color: #ffffff;
    border: none;
    padding: 12px 28px;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
}

.tracking-btn:hover {
    background-color: #221f5c;
}

.tracking-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
}

.error-banner {
    background-color: #fff5f5;
    color: #c53030;
    border: 1px solid #feb2b2;
    padding: 14px 20px;
    border-radius: 8px;
    margin-bottom: 20px;
    font-weight: 500;
}

.result-panel {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    padding: 32px;
}

.panel-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 24px;
    padding-bottom: 28px;
    border-bottom: 1px solid #edf2f7;
}

.small-label {
    font-size: 13px;
    color: #718096;
    display: block;
    margin-bottom: 4px;
}

.container-number {
    font-size: 42px;
    font-weight: 800;
    color: #2f2c79;
    letter-spacing: 1px;
    margin: 0 0 8px;
}

.meta-text {
    color: #4a5568;
    margin: 2px 0;
    font-size: 15px;
}

.status-highlight-card {
    background-color: #2f2c79;
    color: #ffffff;
    padding: 24px 28px;
    border-radius: 12px;
    min-width: 300px;
    max-width: 420px;
}

.latest-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #cbd5e0;
    margin-bottom: 10px;
}

.latest-badge .dot {
    width: 8px;
    height: 8px;
    background-color: #a3e635;
    border-radius: 50%;
}

.status-highlight-card h3 {
    color: #ffffff;
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 8px;
}

.status-highlight-card p {
    color: #e2e8f0;
    font-size: 14px;
    margin: 0;
}

.route-section {
    padding: 28px 0;
    border-bottom: 1px solid #edf2f7;
}

.route-endpoints {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
}

.port-box h4 {
    font-size: 20px;
    font-weight: 700;
    color: #1a202c;
    margin: 0;
}

.voyage-box {
    font-size: 14px;
    color: #4a5568;
    font-weight: 500;
}

.progress-track {
    display: flex;
    justify-content: space-between;
    position: relative;
    margin-top: 15px;
    overflow-x: auto;
    padding: 10px 0px !important;
}

.progress-step {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    text-align: center;
    min-width: 100px;
}

.progress-step::before {
    content: '';
    position: absolute;
    top: 12px;
    left: -50%;
    width: 100%;
    height: 3px;
    background-color: #e2e8f0;
    z-index: 1;
}

.progress-step:first-child::before {
    display: none;
}

.progress-step.completed::before {
    background-color: #9ec600;
}

.step-circle {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background-color: #cbd5e0;
    color: #2f2c79;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    z-index: 2;
    margin-bottom: 8px;
}

.progress-step.completed .step-circle {
    background-color: #9ec600;
}

.progress-step.current .step-circle {
    width: 34px;
    height: 34px;
    margin-top: -4px;
    border: 2px solid #2f2c79;
}

.step-label {
    font-size: 12px;
    color: #4a5568;
    font-weight: 500;
}

.progress-step.current .step-label {
    color: #2f2c79;
    font-weight: 700;
}

.moves-section {
    padding-top: 28px;
}

.moves-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.moves-header h3 {
    font-size: 22px;
    font-weight: 700;
    color: #1a202c;
    margin: 0;
}

.moves-count {
    font-size: 14px;
    color: #718096;
}

.move-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 18px 0;
    border-top: 1px solid #edf2f7;
    gap: 15px;
}

.move-date {
    width: 130px;
    font-size: 14px;
    color: #718096;
    flex-shrink: 0;
}

.move-info {
    flex: 1;
}

.move-title-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 4px;
}

.status-indicator {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 2px solid #cbd5e0;
    display: inline-block;
}

.status-indicator.recorded {
    background-color: #9ec600;
    border-color: #9ec600;
}

.status-indicator.current {
    border: 2px solid #2f2c79;
}

.current-pill {
    background-color: #f0fdf4;
    color: #15803d;
    font-size: 12px;
    padding: 2px 8px;
    border-radius: 12px;
    font-weight: 600;
}

.move-location,
.move-estimate {
    margin: 2px 0 0 20px;
    font-size: 14px;
    color: #718096;
}

.move-code {
    font-family: monospace;
    font-size: 12px;
    color: #a0aec0;
}
</style>