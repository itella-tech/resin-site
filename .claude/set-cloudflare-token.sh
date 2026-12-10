#!/bin/zsh
# resi-cola 用の Cloudflare APIトークンとアカウントIDを .cloudflare.env に保存する。
# トークンは画面に表示されず、チャットにも残らない。
cd "$(dirname "$0")/.." || exit 1

echo "resi-cola 用の Cloudflare 設定を保存します。"
printf "APIトークン（貼り付けても表示されません）: "
read -rs token
echo
printf "アカウントID: "
read -r account
echo

if [[ -z "$token" || -z "$account" ]]; then
  echo "どちらかが空でした。保存せずに終了します。"
  exit 1
fi

umask 077
printf 'CLOUDFLARE_API_TOKEN=%s\nCLOUDFLARE_ACCOUNT_ID=%s\n' "$token" "$account" > .cloudflare.env
echo ".cloudflare.env に保存しました。チャットに戻って「入れた」と伝えてください。"
