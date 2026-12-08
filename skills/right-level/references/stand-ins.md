# Stand-ins

**Read when** you are about to replace a neighbour in a test. The names follow Meszaros [S47].

| Kind | What it does | Use for | Risk |
|---|---|---|---|
| **Dummy** | fills a parameter | arguments that do not matter | none |
| **Stub** | returns fixed answers | forcing a case: timeout, empty, refused | answers the real one never gives |
| **Fake** | a small working version | stores, queues, clocks, mail | drifts from the real one |
| **Spy** | records calls | effects you cannot see otherwise | ties the test to structure |
| **Mock** | fails unless called as told | protocols where order and count *are* the contract | highest |

## Real, or replaced?

| Neighbour | Default |
|---|---|
| Your own pure code | real |
| Database, cache, queue you run | real, in a container |
| Clock, randomness, ids | passed in; fixed in the test |
| File system | real, temp folder |
| Another team's service | stub, plus a shared contract |
| Paid, slow or dangerous third party | fake behind your adapter, plus a scheduled check of the adapter against their sandbox |

## Keep a fake honest

Write the behaviour once and run it twice:

```python
@pytest.fixture(params=["fake", "postgres"])
def orders(request): ...            # returns either implementation

def test_saved_order_can_be_found(orders): ...
def test_unknown_id_is_not_found(orders): ...
def test_same_id_twice_is_refused(orders): ...   # the case where fakes usually lie
```

Fakes usually lie about: uniqueness, ordering, limits, transactions, case sensitivity, time zones, and failure.

## Before and after

```python
# Before: passes if the total is wrong, or if it charges before validating
def test_checkout(mocker):
    gw = mocker.Mock()
    Checkout(gw).pay(cart)
    gw.charge.assert_called_once()

# After: the charge is the outcome, so check what was charged, and that a refusal charges nothing
def test_charges_the_discounted_total():
    gw = FakeGateway()
    Checkout(gw).pay(cart(total=200, code="SAVE10"))
    assert gw.charges == [Charge(amount_cents=18000, currency="EUR")]

def test_invalid_code_charges_nothing():
    gw = FakeGateway()
    with pytest.raises(UnknownCode):
        Checkout(gw).pay(cart(total=200, code="NOPE"))
    assert gw.charges == []
```

**Deeper:** `../../operadic-testing/references/backend.md`, `../../../wiki/levels.md`.
