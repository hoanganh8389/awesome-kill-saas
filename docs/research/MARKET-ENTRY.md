# Market entry: customers, sales and numbers

Research for the domain-first catalog (spec v0.3, Stage 0A). All pages were accessed on **2026-12-15**. Prices are copied as the vendor's own page showed them that day. "Unknown" means no page was found or opened that states the fact. Nothing here is a claim of parity with any product. Product names only describe a workflow's scope. Machine-readable form: [market-entry.json](market-entry.json).

## 1. What the sources say, and what they do not

| # | Claim in spec v0.3 §1.2 | What the source says | Source | Status |
| --- | --- | --- | --- | --- |
| 1 | Gartner: worldwide SaaS revenue USD 218.5B in 2024; CRM 51.4%, ERP 20.2% | The abstract, published 27 May 2025, reads: "Worldwide SaaS revenue grew by 16.7% to $218.5 billion in 2024", with "CRM accounted for 51.4% … followed by ERP with a 20.2% share". The report is titled "Market Share: Enterprise Application Software as a Service". | [gartner.com/en/documents/6526202](https://www.gartner.com/en/documents/6526202) | **Partly verified.** The page returned HTTP 403 and the report is paywalled. Figures come from the search index's copy of the abstract. Cite as "Gartner abstract, 27 May 2025" and re-check in a browser before publishing. |
| 2 | VECOM EBI 2023: 91% of 6,879 respondents use finance/accounting software | The VECOM landing page has no figures. A PDF copy hosted on a third-party site, p.37: "91% of the surveyed enterprises used financial and accounting software". Figure 25 (2022): accounting/finance 91%, HR 57%, CRM 33%, SCM 31%, ERP 22%. "6,879 eligible answer sheets". | [en.vecom.vn EBI 2023](https://en.vecom.vn/vietnam-e-commerce-business-index-report-ebi-2023) · [PDF copy (hatex.vn)](https://hatex.vn/public/upload/files/Tin-tuc-su-kien-2023/B%C3%A1o%20c%C3%A1o%20EBI%202023%20-%20En.pdf) | **Verified by the peer research session from the PDF copy. Not re-read by this session**: this session's own research found only the landing page. Prefer row 3 as the current figure. |
| 3 | VECOM 2025 report | p.30: "90% of the surveyed enterprises use Accounting and finance software". Figure 3: accounting/finance 90%, SCM 20%, customer relationships 18%, POS software 13%, digital marketing 12%, ERP 9%. "Over 5,000 valid survey forms". Also reported in the press: "90% doanh nghiệp có sử dụng phần mềm kế toán, tài chính". | [en.vecom.vn E-Business Report 2025](https://en.vecom.vn/vietnam-e-business-report-2025) (PDF linked from the page) · [Đại biểu Nhân dân, 25/04/2025](https://daibieunhandan.vn/doanh-nghiep-it-quan-tam-xuat-khau-truc-tuyen-post411411.html) | **90% verified twice: from the PDF (peer session) and from the press report (this session).** The CRM 18% and POS 13% figures come from the PDF only, as read by the peer session. |
| 4 | Sapo survey of 15,000 retailers | VNA, 18/02/2026: 57.3% had access to basic tax and e-invoice information; 47.05% issue more than 10,000 invoices a year; AI priorities are marketing 59.9%, data/reporting 52%, customer service 47.1%. It has no findings on POS or accounting software adoption. | [VNA](https://vietnam.vnanet.vn/english/print/retailers-see-tax-compliance-ai-as-key-to-survival-in-2026-survey-429757.html) | **Verified.** Vendor-run survey. Do not cite it as a software-adoption figure. |
| 5 | EU enterprise ERP / CRM use, 2025 | Eurostat, 20 May 2026: ERP use ranges from 41% (small enterprises) to 89% (large); CRM from 25% to 65%. | [Eurostat](https://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/ddn-20260520-1) | Verified (official statistics) |
| 6 | Vietnam POS software market | IMARC: USD 68.49 million in 2025, a forecast of USD 131.82 million by 2034, CAGR 7.55%. The methodology is not public. | [IMARC](https://www.imarcgroup.com/vietnam-pos-software-market) | IMARC's own claim; not independently checked |

**Not the same 90%:** VECOM's 90–91% are survey results about how many enterprises use accounting software. They have nothing to do with the campaign's "90% done" (a design target for reusable groundwork) or "up to 90% fewer AI tokens" (a benchmark target). Neither campaign figure is a measured result.

**What these sources do not show:**
- They do **not** show that CRM, POS/Sales and accounting together form a majority of all SaaS. Gartner's 51.4% + 20.2% describes one Gartner market (enterprise application SaaS), not all SaaS, and Gartner does not isolate POS.
- **Adoption is not market share.** VECOM's 90–91% counts any accounting software: desktop or cloud, paid or free. Its respondents are enterprises answering an e-commerce survey; household businesses are not covered.
- **Where CRM and POS adoption is low** (18% and 13% in the 2025 sample), a free, owned alternative is a way in, not a replacement of an existing subscription.

**Why these three domains first:** every small business keeps numbers, most sell, and many already pay for one of the 18 products below. This is a planning choice (80% of effort on these domains, 20% elsewhere), not a market-share claim.

## 2. Vendor records

How to read the table:
- **Workflows** marked † were read on the vendor's own page. The rest are standard features of the category and were not checked.
- **Entry price** is the first paid tier as the page showed it: list price, with any promotion noted. It is a dated observation, not a quote.

### CRM: own your customers

| Vendor | Geography / buyer | High-frequency workflows | Entry paid tier (2026-12-15) | Export / migration | Localization | Catalog entry · open alternatives |
| --- | --- | --- | --- | --- | --- | --- |
| Pancake | VN; social commerce and retail SMEs ("260,000+ businesses", vendor claim) | multichannel chat inbox, orders from chats and livestreams, CRM, chatbot † | **Unknown.** Prices load dynamically; not public | Unknown | Free "Fintab" accounting app listed | [customer-care-history](../../catalog/entries/customer-care-history.json) · Open Cake, Chatwoot |
| Getfly | VN; SMEs ("6,000+", vendor claim) | customer data, Email/SMS/ZNS automation, KPIs and reports † | Startup **521.000đ/month**, 3 users, 12-month term ([pricing](https://getfly.vn/bang-gia.html)) | "90+ open API connection tools" claimed; no API docs linked | — | [crm-contacts](../../catalog/entries/crm-contacts.json), [sales-pipeline](../../catalog/entries/sales-pipeline.json) · Open Cake, Twenty, Krayin |
| MISA AMIS CRM | VN; B2B, distribution, multichannel | customer data, sales KPIs, field check-in, pipeline, links to accounting and warehouse † | Starter **425.000 VNĐ/month**, 5 users, minimum 12 months ([pricing](https://amis.misa.vn/bang-gia-phan-mem-misa-amis-crm/)). MISA's own pages show conflicting prices (peer session finding). | Excel/CSV import; API "on request" | Accounting–sales link inside MISA | [crm-contacts](../../catalog/entries/crm-contacts.json) · Open Cake, SuiteCRM |
| HubSpot | Global; SMB to mid-market | contacts, deals, email tracking, forms, reports | Starter **USD 20/seat/month** list; new-customer promotion USD 7 (annual) or USD 10 (monthly) ([pricing](https://www.hubspot.com/pricing/crm)) | Records export to CSV / XLS / XLSX ([help](https://knowledge.hubspot.com/import-and-export/export-records)) | USD, plus tax | [crm-contacts](../../catalog/entries/crm-contacts.json), [sales-pipeline](../../catalog/entries/sales-pipeline.json) · Twenty, EspoCRM |
| Salesforce | Global; SMB to enterprise | leads, opportunities, accounts, forecasting | Starter Suite **USD 25/user/month** ([pricing](https://www.salesforce.com/sales/pricing/)) | Unknown (help pages blocked fetching) | Unknown | [sales-pipeline](../../catalog/entries/sales-pipeline.json) · SuiteCRM, Frappe CRM |
| Zoho CRM | Global; SMB to mid-market | leads, deals, workflow automation | Shown in INR from this location: CRM Plus Starter ₹420, Standard ₹800 /user/month. **USD unknown.** | Unknown | Regional pricing | [crm-contacts](../../catalog/entries/crm-contacts.json) · EspoCRM, Krayin |

### POS / Sales: own your sales

| Vendor | Geography / buyer | High-frequency workflows | Entry paid tier (2026-12-15) | Export / migration | Localization | Catalog entry · open alternatives |
| --- | --- | --- | --- | --- | --- | --- |
| KiotViet | VN; retail, F&B, beauty, lodging ("300.000+", vendor claim) | POS, e-commerce sync, QR payments, timekeeping, household accounting † | Retail plan **270.000đ**, 3 accounts, 1 branch; billing period not stated ([pricing](https://www.kiotviet.vn/phi-dich-vu)) | [Public API](https://www.kiotviet.vn/huong-dan-su-dung-kiotviet/retail-ket-noi-api/public-api/) (products, orders, invoices, customers); plan access not stated | Free e-invoices (5,000/year on entry plan), digital signature | [retail-checkout](../../catalog/entries/retail-checkout.json), [catalog-pricing](../../catalog/entries/catalog-pricing.json) · Open-Kiot, Open Source POS |
| Sapo | VN; retail, F&B, online | POS, omnichannel, e-invoice, bookkeeping † | Start Up **170.000đ/month** for 2+ years (F&B section: 249.000đ list) ([pricing](https://www.sapo.vn/bang-gia.html)) | [Excel import/export](https://help.sapo.vn/cau-hinh-xuat-nhap-file-quan-ly-cac-file-excel-duoc-tai-xuong-tai-len-phan-mem-sapo-1); API docs did not load | Invoicing and tax filing "per current regulations" | [retail-checkout](../../catalog/entries/retail-checkout.json) · Open-Kiot, NexoPOS |
| Nhanh.vn | VN; multichannel retail | POS, e-invoice sync, stock, orders, shipping | POS Basic **250.000đ/store/month** list; 150.000đ for 2+ years ([pricing](https://nhanh.vn/bang-gia)) | [Open API](https://open.nhanh.vn/) (products, orders, customers, stock) | Synced e-invoicing | [pos-promotions](../../catalog/entries/pos-promotions.json), [retail-checkout](../../catalog/entries/retail-checkout.json) · Open-Kiot |
| Square | Global (US page); micro and small merchants | checkout, catalog, customers, payments | Free plan; Plus **USD 49/month/location**; card 2.6% + 15¢ ([pricing](https://squareup.com/us/en/point-of-sale/software/pricing)) | [APIs](https://developer.squareup.com/docs): Orders, Catalog, Customers | US | [catalog-pricing](../../catalog/entries/catalog-pricing.json) · Open Source POS |
| Shopify POS | Global; online + in-store retail | checkout, unified inventory, staff | POS Pro **USD 89/month/location** yearly, on top of a Shopify plan from USD 25 ([pricing](https://www.shopify.com/pos/pricing)) | [Products CSV export](https://help.shopify.com/en/manual/products/import-export/export-products) | — | [retail-checkout](../../catalog/entries/retail-checkout.json) · NexoPOS |
| Lightspeed Retail | Global; independent retail | POS, inventory, purchasing | Basic **USD 89/month**; billing period not stated ([pricing](https://www.lightspeedhq.com/pos/retail/pricing/)) | [R-Series API](https://developers.lightspeedhq.com/retail/introduction/introduction/) | — | [stock-lot-expiry](../../catalog/entries/stock-lot-expiry.json) · InvenTree, Open-Kế toán |

### Accounting: own your numbers

| Vendor | Geography / buyer | High-frequency workflows | Entry paid tier (2026-12-15) | Export / migration | Localization | Catalog entry · open alternatives |
| --- | --- | --- | --- | --- | --- | --- |
| MISA (AMIS Kế toán, MISA SME) | VN SMEs | ledger and vouchers, e-invoices, e-banking, tax filing † | AMIS Starter **3.650.000 VNĐ/year**, 3 users ([pricing](https://amis.misa.vn/20355/bao-gia-phan-mem-ke-toan-online-misa-amis/)); SME Standard 6.150.000/year ([pricing](https://sme.misa.vn/bao-gia/)) | Unknown | Circular 99/2025 replaces Circular 200 from FY2026; Circular 133 kept for SMEs (MISA's page) | [vietnam-accounting](../../catalog/entries/vietnam-accounting.json) · Open-Kế toán |
| FAST Accounting Online | VN SMEs | vouchers, ledgers, reports, e-invoice † | **From 146.000đ/month**, prepaid 6–24 months. This session read it on [fast.com.vn](https://fast.com.vn/phan-mem-ke-toan-online/); the peer session found it only in a vendor brochure. Re-check before quoting. | Excel / XML read and export | Circulars 88/2021, 40/2021 (household) | [vietnam-accounting](../../catalog/entries/vietnam-accounting.json) · Open-Kế toán, ERPNext |
| EasyBooks | VN; businesses, households, service firms | AI data entry, invoice sync from the tax authority, e-invoices † | "Thông tư 152" package **1.000.000 vnđ/year** + 1.000.000đ setup ([pricing](https://easybooks.vn/bang-gia)) | Excel import from older software | Circulars 99, 133, 152 | [invoicing](../../catalog/entries/invoicing.json) · Open-Kế toán, InvoiceShelf |
| QuickBooks Online | Global (US page); micro and SMB | invoicing, expenses, bank feeds | Simple Start **$38/month** list (promo $19 for 3 months) ([pricing](https://quickbooks.intuit.com/pricing/)) | Unknown | US | [bank-reconciliation](../../catalog/entries/bank-reconciliation.json) · GnuCash |
| Xero | Global (US page) | invoicing, bank reconciliation, bills | Early **USD 27/month** usual ([pricing](https://www.xero.com/us/pricing-plans/)) | [Accounting API](https://developer.xero.com/documentation/api/accounting/overview) | US | [bank-reconciliation](../../catalog/entries/bank-reconciliation.json), [receivables-aging](../../catalog/entries/receivables-aging.json) · GnuCash, Awesome Kế toán |
| FreshBooks | Global; freelancers, micro | invoicing, time, expenses | Lite **USD 23/month**, 5 clients ([pricing](https://www.freshbooks.com/pricing)) | [JSON API](https://www.freshbooks.com/api/start) | — | [invoicing](../../catalog/entries/invoicing.json) · InvoiceShelf |

**Gaps in these records:**
- No pain points are listed, because no independent source naming them was found.
- No official export docs were found for KiotViet's lower plans, Getfly, Pancake, FAST or EasyBooks.
- License notes for the open alternatives are in [SOURCES.md](../SOURCES.md). Two are not OSI-approved: Akaunting (BSL) and Invoice Ninja (Elastic 2.0). frappe/books is archived and not listed.

## 3. Scoped functions mapped to our apps

Each status below comes from reading code and tests at the pinned commit (see the [app profiles](../apps/)). "Proof here" links to a run recorded by this repository.

| Domain | Scoped function | App | Status | Proof here |
| --- | --- | --- | --- | --- |
| CRM | Create contact, one identity across channels, same name never merges | Open Cake | ready | [case](../../cases/case-20261215-crm-contacts-open-cake-cold/case.json) 4/4 · 44 tests |
| CRM | Contact search by free text | Open Cake | not-run (directory listing and identity lookup only) | — |
| CRM | Touch history, tags, assignment, append-only | Open Cake | ready | same case |
| CRM | Deals / pipeline | — | planned (no OpenSilk module) | — |
| CRM | Zalo / Facebook through a real Hub | Open Cake | not-run | — |
| POS | Catalog, units, price list, tax rate | Open-Kiot | ready | [case](../../cases/case-20261215-retail-checkout-open-kiot-cold/case.json) 4/4 · 53 tests |
| POS | Sale confirm: one transaction, idempotent, last-unit race | Open-Kiot | ready (API; no screen) | same case |
| POS | Checkout screen | Open-Kiot | planned | — |
| POS | Promotions | Open POS (pos-core), Open-Kế toán modules/pos | partial; Open POS blocked by missing license | — |
| Accounting | Vouchers to an append-only ledger | Open-Kế toán | ready, with one test failing under the app role | [fail](../../cases/case-20261215-ledger-vouchers-open-ketoan-run1/case.json) 3/4 · [pass as owner](../../cases/case-20261215-ledger-vouchers-open-ketoan-run2/case.json) 4/4 |
| Accounting | Lots and expiry | Open-Kế toán | partial (FEFO picking partial per its Silk) | same cases |
| Accounting | Bank reconciliation | Awesome Kế toán skill | ready | [case](../../cases/case-20261215-bank-reconciliation-skill-cold/case.json) 4/4 |
| Accounting | Receivables aging | Awesome Kế toán skill, Open-Kế toán | documented, not run | — |

The connected journey (customer → order → stock / payment → accounting) is in [JOURNEY.md](../JOURNEY.md).

## 4. Upstream gap and backlog proposals

These are proposals for the owners of each repository. This repository changes no upstream code.

| # | Repository | Proposal | Why |
| --- | --- | --- | --- |
| G1 | open-ketoan | Make `ledger-flow.test.ts` "database chặn sửa dòng sổ cái" pass under `DB_SET_ROLE=ketoan_app` (accept the permission error or test as owner) | It fails under the role its own CI test step sets ([case run1](../../cases/case-20261215-ledger-vouchers-open-ketoan-run1/case.json)). Tracked upstream in [open-ketoan#1607](https://github.com/hoanganh8389/open-ketoan/issues/1607) (reproduction added 2026-12-15) |
| G2 | open-kiot | Update README and `bizcity.app.json`: sale confirm exists and is tested | Docs say "planned"; agents trust docs first |
| G3 | open-kiot | Ship the outbox sender to `bizcity_ledger_intake@1` (ROADMAP P4) | The sales → numbers link is the main missing piece |
| G4 | open-kiot | Checkout screen | Users need a screen to replace a POS |
| G5 | open-cake | Publish Business Silks (`docs/silk/index.json` is empty) and a free-text contact search test | Less Rediscovery for agents; search is a core CRM check |
| G6 | open-cake ↔ open-pos | Agree the order-request route: Cake calls `open-pos/v1/order-requests`, which is not in the open-pos snapshot | The customers → sales link runs only against fakes |
| G7 | open-pos | Declare a license | Blocks any reuse |
| G8 | opensilk-*-kit | Re-pin open-silk from v0.8.0-beta.22 to 0.9.0 | Kits lag the release |
| G9 | opensilk-benchmarks | Support arms C–E in `tools/run.mjs`, and produce ≥ 5 accepted runs per arm for B01, B03 and B04 (owner-approved budget) | The token scoreboard cannot show anything else |
| G10 | awesome-ke-toan | Mark which skills post to a ledger and which only report | It is not clear from outside where a skill stops |
