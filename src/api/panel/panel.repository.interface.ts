import {
  PanelSummary,
  HeatmapCell,
  HeatmapResult,
  PanelRegionMatrix,
  UnclassifiedResult,
  UpdatesResult,
  DemographicsSummary,
  ViewershipSummary,
} from './panel.types'

export interface IPanelRepository {
  getSummary(): Promise<PanelSummary>
  getHeatmap(): Promise<HeatmapResult>
  getRegion(regionCodeOrName: string | number): Promise<PanelRegionMatrix | null>
  getUnclassified(): Promise<UnclassifiedResult>
  getUpdates(): Promise<UpdatesResult>
  getDemographics(): Promise<DemographicsSummary>
  getViewership(timeWindow?: string, bypassCache?: boolean): Promise<ViewershipSummary>
  getPaymentDetails(): Promise<Record<string, unknown>[]>
  updatePaymentDetails(
    id: string,
    payload: {
      incentive?: number | null
      one_time_bonus?: number | null
      quarterly_performance?: number | null
    }
  ): Promise<Record<string, unknown> | null>
  getPaymentHhids(): Promise<{ hhid: string; name_surname: string | null }[]>
  getIncentivePayments(hhid: string, year?: number): Promise<Record<string, unknown>[]>
  upsertIncentivePayment(payload: {
    hhid: string
    year: number
    month: string
    amount: number | null
  }): Promise<Record<string, unknown>>
}

