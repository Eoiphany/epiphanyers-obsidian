```Python
def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Continuous-space base-station deployment via simulated annealing")
    parser.add_argument("--seed-Experiment", default=42, type=int, help="Global random seed")
    return parser.parse_args()

def main() -> None:
    args = parse_args()
    # 使用下划线将-转换
    set_seed(args.seed_Experiment)
```