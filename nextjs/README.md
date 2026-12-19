# profile-site

https://gomorishita.com のソース。Next.js の静的書き出し(`out/`)を Cloudflare Workers の静的アセットとして配信し、お問い合わせフォーム(`/api/contact`)を `worker/index.ts` で処理する。

## 開発

```bash
npm install
npm run dev
```

http://localhost:3000 で確認できる。Worker(お問い合わせフォーム)まで含めて確認するときは `npm run preview` を使う。Turnstile はローカルでは公式テストキーを使う。シークレットは `.dev.vars` の `TURNSTILE_SECRET_KEY`、サイトキーは `.env.local` の `NEXT_PUBLIC_TURNSTILE_SITE_KEY` に置く(未設定なら本番のサイトキーになる)。

## デプロイ

```bash
npx wrangler login   # 初回のみ
npm run deploy
```

`next build` で `out/` を作り、`wrangler deploy` で Worker `profile-site` に上げる。カスタムドメイン(`gomorishita.com` / `www.gomorishita.com`)などの設定は `wrangler.jsonc` にある。

Turnstile のシークレットキーは Worker のシークレットとして登録しておく。

```bash
npx wrangler secret put TURNSTILE_SECRET_KEY
```
