import { startTransition, type FormEvent } from "react";

/**
 * フォームの送信を Server Action に渡す。
 * <form action={...}> だと React 19 は送信後にフォームを初期値へ戻すため、
 * 入力エラーで差し戻したときに入力内容が消えてしまう。onSubmit 経由なら入力が残る。
 */
export function keepInput(dispatch: (fd: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget, (e.nativeEvent as SubmitEvent).submitter);
    startTransition(() => dispatch(fd));
  };
}
