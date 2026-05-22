function round_to_two_places(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function calcuate_monthy(true_monthy: number): number {
  const ten_p = true_monthy * 0.1;
  const rand_added = Math.random() * ten_p;
  const nonce = round_to_two_places(rand_added);

  return true_monthy + nonce;
}

export function calcuate_ratio_to_ref(
  ref_point: number,
  target: number,
): number {
  if (ref_point == 0 || target == 0) {
    return 0;
  }

  return round_to_two_places(target / ref_point);
}
