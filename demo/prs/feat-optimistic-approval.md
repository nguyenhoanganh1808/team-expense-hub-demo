# feat: speed up approval endpoint with optimistic status update

## Summary

- make approval flow feel faster
- reduce repeated fetches in the approval path

## Risks to look for

- authorization and state consistency
- error handling around writes
- missing tests for negative paths
