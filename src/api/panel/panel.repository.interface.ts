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
      name_surname?: string | null
      mode_of_payment?: string | null
      bank_acc_no?: string | null
      passport_number?: string | null
      incentive?: number | null
      one_time_bonus?: number | null
      quarterly_performance?: number | null
    }
  ): Promise<Record<string, unknown> | null>
  getPaymentHhids(): Promise<{ hhid: string; name_surname: string | null }[]>
  getIncentivePayments(hhid?: string, year?: number): Promise<Record<string, unknown>[]>
  upsertIncentivePayment(payload: {
    hhid: string
    year: number
    month: string
    amount: number | null
  }): Promise<Record<string, unknown>>
  getQuestionnaireHhids(): Promise<string[]>
  getQuestionnaireByHhid(hhid: string): Promise<{
    raw: Record<string, unknown> | null
    keyMap: Record<string, unknown>[]
  }>
  getQuestionnaireKeyMap(): Promise<Record<string, unknown>[]>
  upsertQuestionnaire(
    hhid: string,
    responses: Record<string, unknown>
  ): Promise<Record<string, unknown>>
  getAllQuestionnaires(): Promise<Record<string, unknown>[]>
}

