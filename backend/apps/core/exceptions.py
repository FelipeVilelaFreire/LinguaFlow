class DomainError(Exception):
    """Raised by backend domain services when a rule cannot be satisfied."""

    def __init__(self, detail: str, *, code: str = "domain_error"):
        super().__init__(detail)
        self.detail = detail
        self.code = code

