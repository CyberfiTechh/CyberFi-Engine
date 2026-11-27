# CyberFi Engine

CyberFi masaüstü uygulamasının ajan motoru dağıtımı. Kaynak [Happy Agent](https://github.com/slopus/happy-agent), MIT lisansı ve [özgün bildirim](LICENSE-Happy-Agent.txt) korunur.

## GPT‑6.2 kaynak desteği

`branding/gpt62-support.patch`, mevcut 0.4.128 kaynak zincirinden sonra uygulanır.
Codex ve Codex CLI kataloglarına GPT‑6.2 Sol ve GPT‑6.2 Astra ekler; eski model
seçimlerini ve kullanıcı filtrelerini korur. Model kimlikleri, Responses Lite,
compaction hash ve bağlam sınırları [OpenAI Codex'in sabit kataloğundan](https://github.com/openai/codex/blob/6c0cee502d215e5df2dd9a303cf2e252229c9e12/codex-rs/models-manager/models.json)
doğrulanmıştır. Sol 500.000, Astra 272.000 token varsayılan bağlam kullanır;
872.000 token isteğe bağlı üst sınır otomatik etkinleştirilmez. Varsayılan efor
`low`; desteklenen motor eforları `low`, `medium`, `high`, `xhigh`, `max`.
Codex'in otomatik delegasyon içeren `ultra` seçeneği bu motor yüzeyinde sunulmaz.

Kaynak ve yayımlanmış `happy-providers@0.0.53` çalışma zamanı birlikte yamalanır.
Donmuş kilit dosyası, paketle birlikte gelen Codex'i resmî asgari sürüm
`0.166.0` ile sabitler; kullanıcının sistem Codex kurulumu değiştirilmez.
Derleme öncesi sağlayıcı kontrolü yeni çalışma zamanı modüllerini birebir
doğrular; `branding/gpt62-source.json` kaynak ve yama özetlerini kaydeder.
Windows ve iki macOS mimarisinin mevcut CI hatları katalog/alias,
istek profili, filtre ve paket bağlama kontrollerini çalıştırır.

Bu kaynak değişikliği tek başına kurulu motoru güncellemez veya yeni bir motor
sürümü yayımlamaz. Gerçek hesaptaki model erişimi ayrıca doğrulanmalıdır.

## 0.4.128 hazırlığı

Bu aday sürüm, açık araç kimliği arandığında doğru aracı önce getirir; böylece yönetici alt ajanları gereksiz keşif turları olmadan başlatabilir. Alt ajan geçmişindeki sınırlı mesaj ve çalışma kimlikleri, yöneticinin sonuçları gerçek kanıtla doğrulayıp görevleri Bitti sütununa taşımasını sağlar. Keşif çağrısı sınırı, erişim kontrolleri ve geçmişin bağlam bütçesi korunur.

Kanonik düzeltilmiş kaynak `28203c23edc5a6d30c6f908601618b3abd25ba99`; sabit upstream `3d672e414d70804cf9f1b20b44d7243c78e063c3` üzerine önceki yamalar ve `branding/provider-history-completion.patch` uygulanır. `branding/engine128-source.json` 18 dosyanın özetlerini kaydeder. Yayımlanmış `@slopus/happy-providers@0.0.53`, pnpm yaması ve donmuş kilit dosyasıyla kullanılır; derleme öncesi kontrol gerçek çözümlenen modülün kanonik derlenmiş dosyayla birebir eşleşmesini zorunlu tutar. Önceki çalışma planı ve 126 yamaları değiştirilmez.

Windows hattı yeni `v0.4.128` taslağını oluşturur; Intel ve ARM Mac hattı aynı taslağa yalnız eksik varlıkları ekler. Üç mimari, altı arşiv/özet varlığı ve masaüstü kabul kontrolleri tamamlanmadan kararlı yayın yapılmaz. Önceki yayınlar ve varlıklar korunur.

Windows özel motor denemesinde gerçek yönetici iki alt ajanı başlatıp sonuçlarını doğrulayarak iki görevi tamamladı. Üç mimarinin sürüm 128 yerel kontrolleri ayrıca CI üzerinde çalışır. CyberFi simgeleri, Türkçe ses varsayılanları, MCP kimlikleri, kullanıcı ayarları, Unicode komutları ve dosyaları koruyan arşivleme davranışı korunur. Mac imzası ad hoc olup Developer ID/noter onayı değildir.

```sh
gh workflow run cyberfi-windows-engine.yml --repo CyberfiTechh/CyberFi-Engine --ref main
gh workflow run cyberfi-macos-engine.yml --repo CyberfiTechh/CyberFi-Engine --ref main
```

İş akışları yalnız bu açık deponun `main` dalından çalışır. Mevcut etiket veya dosyanın üzerine yazılmaz. SDK, izin ve yerel imza kontrolleri korunur; yeni görev başlaması eski yayınları kaldırmaz.
