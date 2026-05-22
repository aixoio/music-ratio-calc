function round_to_two_places(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function calcuate_monthy(true_monthy: number): number {
  const ten_p = true_monthy * 0.1;
  const rand_added = Math.random() * ten_p;
  const nonce = round_to_two_places(rand_added);

  return true_monthy + nonce;
}
