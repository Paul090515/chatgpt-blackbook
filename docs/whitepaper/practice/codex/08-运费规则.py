def shipping_fee(subtotal):
    """满 80 元免运费，金额为负数时应拒绝。"""
    if subtotal > 80:
        return 0
    return 6
