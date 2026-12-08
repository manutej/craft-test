# Java tells

Read when you write or review JUnit tests. Check names against the versions in your build file.

| Trap | Why | Do |
|---|---|---|
| `verify(repo).save(any())` as the only check | any garbage passes | `ArgumentCaptor`, or a fake repository and assert its content |
| `assertTrue(a.equals(b))` | the message says "expected true" | AssertJ `assertThat(a).isEqualTo(b)` |
| `assertThat(x);` with nothing after | checks nothing | Error Prone flags it; or complete it |
| `assertThrows(Exception.class, …)` | catches everything | the exact class, then assert its message or code |
| Several lines in the `assertThrows` lambda | which one threw? | one call |
| `new BigDecimal("2.0").equals(new BigDecimal("2.00"))` | false: scale differs | `isEqualByComparingTo` |
| `@SpringBootTest` for a pure rule | slow; many contexts | plain JUnit |
| `@Transactional` test with rollback | hides flush, commit and lazy-loading bugs | commit for real in at least the service checks |
| H2 for PostgreSQL | different locks, types, SQL | Testcontainers |
| `@MockBean` / `@MockitoBean` everywhere | a new context for each different set of mocks; nothing real left. (`@MockBean` was deprecated in Spring Boot 3.4) | fakes at the edge |
| `Thread.sleep` | flaky and slow | Awaitility |
| `LocalDateTime.now()` | not controllable | inject `Clock` |
| `@Disabled` without reason | silently missing | reason, ticket, date |
| Static mutable state, `@TestInstance(PER_CLASS)` | order dependence | fresh instances; random method order |
| Surefire name patterns | `FooIT` without Failsafe, `FooSpec`, `ShouldFoo` never run | check the count in the report |

## Useful

JUnit 5 with `@ParameterizedTest(name = "{0}")` · AssertJ · jqwik (properties, stateful) · PIT (mutation; start with changed
classes) · Testcontainers · WireMock at the network edge · REST Assured or MockMvc · Pact · ArchUnit · Awaitility.

**A fake and the real one, same contract:** an abstract `OrdersContract` with the tests, and two subclasses that supply
`InMemoryOrders` and `PostgresOrders`.

**A race on purpose:** `CountDownLatch` between the read and the write, with a timeout on every `await`: correct code that locks will never arrive. jcstress for low-level code.
