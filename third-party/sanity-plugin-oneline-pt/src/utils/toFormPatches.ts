import {type Patch} from '@portabletext/editor'
import {FormPatch} from 'sanity'
import {SANITY_PATCH_TYPE} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

export function toFormPatches(patches: Patch[]): FormPatch[] {
  return patches.map((p: Patch) => ({...p, patchType: SANITY_PATCH_TYPE}) as FormPatch)
}
