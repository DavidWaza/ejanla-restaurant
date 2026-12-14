import { defineStore } from 'pinia'
import { computed } from 'vue'
import {
  DEFAULT_BRANCH_ID,
  getBranch,
  isBranchId,
  type BranchId,
} from '@/features/branches/domain/branches'
import { persistedRef } from './persist'

/** The branch the visitor is ordering from / booking at. Cross-screen, so Pinia. */
export const useBranchStore = defineStore('branch', () => {
  const branchId = persistedRef<BranchId>('ejanla:branch', DEFAULT_BRANCH_ID, isBranchId)
  const branch = computed(() => getBranch(branchId.value))

  function select(id: BranchId) {
    branchId.value = id
  }

  return { branchId, branch, select }
})
