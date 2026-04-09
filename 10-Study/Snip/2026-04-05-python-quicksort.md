---
tags:
  - 排序算法
date: 2026-04-05
---
```python
def quick_sort(arr, left, right):
    if left >= right:
        return

    pivot = arr[left]  # 选第一个元素作为基准
    i, j = left, right

    while i < j:
        # 从右往左找比 pivot 小的
        while i < j and arr[j] >= pivot:
            j -= 1
        arr[i] = arr[j]

        # 从左往右找比 pivot 大的
        while i < j and arr[i] <= pivot:
            i += 1
        arr[j] = arr[i]

    arr[i] = pivot  # 放回基准

    # 递归左右两边
    quick_sort(arr, left, i - 1)
    quick_sort(arr, i + 1, right)
```
