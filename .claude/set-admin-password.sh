#!/bin/zsh
# 本番の管理画面（/admin）のユーザー名とパスワードを Cloudflare Pages のシークレットに保存する。
cd "$(dirname "$0")/.." || exit 1
set -a; . ./.cloudflare.env; set +a

echo "管理画面（resi-cola.com/admin）のログイン情報を設定します。"
printf "ユーザー名（空なら staff）: "
read -r user
user=${user:-staff}
printf "パスワード（12文字以上・表示されません）: "
read -rs pw1; echo
printf "もう一度: "
read -rs pw2; echo

if [[ "$pw1" != "$pw2" ]]; then echo "パスワードが一致しません。保存せずに終了します。"; exit 1; fi
if (( ${#pw1} < 12 )); then echo "12文字以上にしてください。保存せずに終了します。"; exit 1; fi

printf '%s' "$user" | npx wrangler pages secret put ADMIN_USER --project-name=resi-cola >/dev/null && \
printf '%s' "$pw1" | npx wrangler pages secret put ADMIN_PASSWORD --project-name=resi-cola >/dev/null && \
echo "保存しました（ユーザー名: $user）。チャットに戻って伝えてください。" || echo "保存に失敗しました。"
