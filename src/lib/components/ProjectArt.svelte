<script lang="ts">
	import type { ProjectVisual } from '#lib/data/projects';

	interface Props {
		visual: ProjectVisual;
		accent: string;
		accent2: string;
	}

	let { visual, accent, accent2 }: Props = $props();
	const uid = $props.id();
</script>

<div class="art art-{visual}" style="--a: {accent}; --b: {accent2}" aria-hidden="true">
	{#if visual === 'nebula'}
		<div class="glow g1"></div>
		<div class="glow g2"></div>
		<div class="win">
			<div class="win-top">
				<span class="dots"><i></i><i></i><i></i></span>
				<span class="win-url">nebula.app / overview</span>
				<span class="win-avatar">N</span>
			</div>
			<div class="win-body">
				<aside class="side">
					<span class="s-logo"></span>
					<span class="s-line active"></span>
					<span class="s-line"></span>
					<span class="s-line"></span>
					<span class="s-line short"></span>
					<span class="s-spacer"></span>
					<span class="s-line short"></span>
				</aside>
				<div class="main">
					<div class="stat-row">
						<div class="stat">
							<small>Portfolio value</small>
							<strong>$48,290</strong>
							<em>+12.4%</em>
						</div>
						<div class="stat">
							<small>24h change</small>
							<strong>+$1,204</strong>
							<em>+2.6%</em>
						</div>
						<div class="stat">
							<small>Assets</small>
							<strong>7</strong>
							<em class="muted">3 chains</em>
						</div>
					</div>
					<div class="chart-card">
						<div class="chart-head">
							<span>Portfolio performance</span>
							<span class="seg"><i class="on"></i><i></i><i></i></span>
						</div>
						<svg class="chart" viewBox="0 0 400 130" preserveAspectRatio="none">
							<defs>
								<linearGradient id="area-{uid}" x1="0" y1="0" x2="0" y2="1">
									<stop offset="0%" stop-color="var(--a)" stop-opacity="0.35" />
									<stop offset="100%" stop-color="var(--a)" stop-opacity="0" />
								</linearGradient>
							</defs>
							<path
								d="M0,105 C30,95 45,100 70,86 C95,72 110,84 140,70 C170,56 190,66 215,52 C240,38 265,48 290,34 C315,20 340,32 365,20 C380,13 392,14 400,10 L400,130 L0,130 Z"
								fill="url(#area-{uid})"
							/>
							<path
								d="M0,105 C30,95 45,100 70,86 C95,72 110,84 140,70 C170,56 190,66 215,52 C240,38 265,48 290,34 C315,20 340,32 365,20 C380,13 392,14 400,10"
								fill="none"
								stroke="var(--a)"
								stroke-width="2.5"
								stroke-linecap="round"
							/>
							<path
								d="M0,118 C40,112 70,114 100,104 C130,94 160,100 190,90 C220,80 250,84 285,68 C320,54 360,56 400,40"
								fill="none"
								stroke="var(--b)"
								stroke-width="1.5"
								stroke-dasharray="4 5"
								opacity="0.8"
							/>
						</svg>
					</div>
					<div class="alloc">
						<span class="alloc-label">Allocation</span>
						<div class="alloc-bar"><i class="a1"></i><i class="a2"></i><i class="a3"></i></div>
					</div>
				</div>
			</div>
		</div>
	{:else if visual === 'lumen'}
		<div class="halo"></div>
		<div class="ring"></div>
		<div class="nav">
			<span class="brand"><i></i>lumen</span>
			<span class="links"><i></i><i></i><i></i></span>
			<span class="nav-btn">Launch app</span>
		</div>
		<div class="copy">
			<span class="kicker">LENDING, SIMPLIFIED</span>
			<div class="headline">DeFi, minus<br />the confusion.</div>
			<div class="lines"><i></i><i></i></div>
			<span class="cta">Start earning <b>→</b></span>
		</div>
		<div class="mini-card">
			<span class="dot"></span>
			<div><small>Total supplied</small><strong>$24.8M</strong></div>
		</div>
		<div class="coin-card">
			<span class="coin">L</span>
			<div class="coin-meta"><strong>Supply USDC</strong><small>Earn while you sleep</small></div>
			<span class="apy">8.2%<small>APY</small></span>
		</div>
	{:else if visual === 'bento'}
		<div class="glow"></div>
		<div class="head">
			<span class="brand">bento<sup>®</sup></span>
			<span class="tag">Creative studio</span>
		</div>
		<div class="grid">
			<div class="tile t1">
				<span class="aster">✳</span>
				<span class="t-small">Est. 2025</span>
			</div>
			<div class="tile t2">
				<strong>We make brands impossible to ignore.</strong>
				<span class="pill">See our work →</span>
			</div>
			<div class="tile t3">
				<span class="smile"><i></i><i></i><b></b></span>
				<small>Good vibes only</small>
			</div>
			<div class="tile t4"><span class="num">01</span><span class="t-name">Strategy</span></div>
			<div class="tile t5"><span class="num">02</span><span class="t-name">Design</span></div>
			<div class="tile t6"><span class="num">03</span><span class="t-name">Build & ship</span></div>
		</div>
	{:else if visual === 'flow'}
		<div class="blob b1"></div>
		<div class="blob b2"></div>
		<div class="app">
			<aside class="side">
				<span class="logo"></span>
				<span class="snav on"></span>
				<span class="snav"></span>
				<span class="snav"></span>
				<span class="snav"></span>
				<span class="spacer"></span>
				<span class="avatar"></span>
			</aside>
			<div class="main">
				<div class="top">
					<div>
						<small>Good evening, Nabiel</small>
						<strong>$12,480.20</strong>
					</div>
					<span class="delta">+8.2%</span>
				</div>
				<div class="chart">
					<div class="chart-head"><span>Spending this week</span><span class="mono">$248.50</span></div>
					<div class="bars">
						<i style="height:36%"></i>
						<i style="height:58%"></i>
						<i style="height:44%"></i>
						<i style="height:76%"></i>
						<i style="height:52%"></i>
						<i style="height:92%"></i>
						<i style="height:64%"></i>
						<i style="height:40%"></i>
						<i style="height:70%"></i>
						<i style="height:48%"></i>
					</div>
				</div>
				<div class="tx">
					<span class="tx-ic i1"></span>
					<div><b>Coffee shop</b><small>Today · Food</small></div>
					<span class="amt">−$4.50</span>
				</div>
				<div class="tx">
					<span class="tx-ic i2"></span>
					<div><b>Monthly savings</b><small>Yesterday · Transfer</small></div>
					<span class="amt plus">+$320.00</span>
				</div>
			</div>
		</div>
	{:else if visual === 'kosku'}
		<div class="map">
			<span class="block b1"></span>
			<span class="block b2"></span>
			<span class="block b3"></span>
			<span class="block b4"></span>
			<span class="block b5"></span>
			<i class="road r1"></i>
			<i class="road r2"></i>
			<i class="road r3"></i>
			<span class="pin p1"></span>
			<span class="pin p2"></span>
			<span class="pin p3"></span>
		</div>
		<div class="top">
			<span class="brand"><i></i>KosKu</span>
			<span class="loc">Bandung · 4.2 km</span>
		</div>
		<div class="search">
			<span class="mag"></span>
			<span>Find a room near campus</span>
			<span class="filter"></span>
		</div>
		<div class="card">
			<div class="thumb"></div>
			<div class="info">
				<strong>Kos Melati</strong>
				<small>2.1 km to campus · Wi-Fi · AC</small>
				<span class="price">Rp 850k <em>/ month</em></span>
			</div>
			<span class="rating">★ 4.9</span>
		</div>
	{:else if visual === 'verse'}
		<div class="glow"></div>
		<div class="top">
			<span class="vlogo"><i></i>verse</span>
			<span class="vnav"><em></em><em></em><em></em></span>
			<span class="vbtn">Connect</span>
		</div>
		<div class="gallery">
			<div class="nft n1">
				<div class="shape s1"></div>
				<div class="meta"><b>Dreamstate #04</b><small>0.82 ETH</small></div>
			</div>
			<div class="nft n2">
				<div class="shape s2"></div>
				<div class="meta"><b>Soft Machine</b><small>1.20 ETH</small></div>
			</div>
			<div class="nft n3">
				<div class="shape s3"></div>
				<div class="meta"><b>Night Bloom</b><small>0.65 ETH</small></div>
			</div>
		</div>
	{/if}
</div>

<style>
	/* ================================ Nebula ================================ */
	.art-nebula {
		background: radial-gradient(120% 120% at 12% 0%, #201b3d 0%, #0c0c17 46%, #050507 100%);
	}
	.art-nebula .glow {
		position: absolute;
		border-radius: 50%;
		filter: blur(9cqw);
		pointer-events: none;
	}
	.art-nebula .g1 {
		width: 46cqw;
		height: 46cqw;
		top: -18cqw;
		right: -8cqw;
		background: var(--b);
		opacity: 0.55;
	}
	.art-nebula .g2 {
		width: 34cqw;
		height: 34cqw;
		bottom: -18cqw;
		left: 2cqw;
		background: var(--a);
		opacity: 0.22;
	}
	.art-nebula .win {
		position: absolute;
		inset: 10% 7% 9% 7%;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border-radius: 2.4cqw;
		border: 1px solid rgba(255, 255, 255, 0.11);
		background: rgba(8, 8, 15, 0.82);
		box-shadow: 0 4cqw 10cqw -2cqw rgba(0, 0, 0, 0.75);
		backdrop-filter: blur(8px);
	}
	.art-nebula .win-top {
		display: flex;
		align-items: center;
		gap: 1.5cqw;
		padding: 1.5cqw 2.2cqw;
		border-bottom: 1px solid rgba(255, 255, 255, 0.07);
		color: rgba(245, 242, 234, 0.5);
	}
	.art-nebula .dots {
		display: flex;
		gap: 0.7cqw;
	}
	.art-nebula .dots i {
		width: 1.05cqw;
		height: 1.05cqw;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.18);
	}
	.art-nebula .dots i:first-child {
		background: var(--a);
	}
	.art-nebula .win-url {
		flex: 1;
		text-align: center;
		font-family: var(--font-mono);
		letter-spacing: 0.04em;
		font-size: 1.15cqw;
	}
	.art-nebula .win-avatar {
		width: 2.6cqw;
		height: 2.6cqw;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--a);
		color: #050507;
		font-weight: 800;
		font-size: 1.15cqw;
	}
	.art-nebula .win-body {
		flex: 1;
		display: flex;
		min-height: 0;
	}
	.art-nebula .side {
		width: 16%;
		border-right: 1px solid rgba(255, 255, 255, 0.06);
		padding: 2.2cqw 1.8cqw;
		display: flex;
		flex-direction: column;
		gap: 1.5cqw;
	}
	.art-nebula .s-logo {
		width: 3.2cqw;
		height: 3.2cqw;
		border-radius: 0.9cqw;
		background: linear-gradient(135deg, var(--a), var(--b));
		margin-bottom: 1cqw;
	}
	.art-nebula .s-line {
		height: 1.05cqw;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.1);
		width: 100%;
	}
	.art-nebula .s-line.short {
		width: 60%;
	}
	.art-nebula .s-line.active {
		background: color-mix(in srgb, var(--a) 70%, transparent);
		width: 85%;
	}
	.art-nebula .s-spacer {
		flex: 1;
	}
	.art-nebula .main {
		flex: 1;
		padding: 2.2cqw;
		display: flex;
		flex-direction: column;
		gap: 1.8cqw;
		min-width: 0;
	}
	.art-nebula .stat-row {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.4cqw;
	}
	.art-nebula .stat {
		border: 1px solid rgba(255, 255, 255, 0.07);
		background: rgba(255, 255, 255, 0.025);
		border-radius: 1.4cqw;
		padding: 1.5cqw 1.6cqw;
		display: flex;
		flex-direction: column;
		gap: 0.5cqw;
	}
	.art-nebula .stat small {
		font-size: 1.1cqw;
		color: rgba(245, 242, 234, 0.45);
	}
	.art-nebula .stat strong {
		font-family: var(--font-display);
		font-size: 2.4cqw;
		letter-spacing: -0.02em;
		color: #f5f2ea;
		line-height: 1.05;
	}
	.art-nebula .stat em {
		font-style: normal;
		font-family: var(--font-mono);
		font-size: 1.05cqw;
		color: var(--a);
	}
	.art-nebula .stat em.muted {
		color: rgba(245, 242, 234, 0.4);
	}
	.art-nebula .chart-card {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		border: 1px solid rgba(255, 255, 255, 0.07);
		background: rgba(255, 255, 255, 0.02);
		border-radius: 1.4cqw;
		padding: 1.5cqw 1.6cqw 1cqw;
	}
	.art-nebula .chart-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 1.15cqw;
		color: rgba(245, 242, 234, 0.6);
	}
	.art-nebula .seg {
		display: flex;
		gap: 0.4cqw;
		padding: 0.35cqw;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.05);
	}
	.art-nebula .seg i {
		width: 3cqw;
		height: 1.1cqw;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.1);
	}
	.art-nebula .seg i.on {
		background: var(--a);
	}
	.art-nebula .chart {
		flex: 1;
		width: 100%;
		min-height: 0;
		margin-top: 1cqw;
	}
	.art-nebula .alloc {
		display: flex;
		align-items: center;
		gap: 1.5cqw;
		font-size: 1.1cqw;
		color: rgba(245, 242, 234, 0.5);
	}
	.art-nebula .alloc-bar {
		flex: 1;
		display: flex;
		height: 1.1cqw;
		border-radius: 999px;
		overflow: hidden;
		gap: 0.35cqw;
	}
	.art-nebula .alloc-bar i {
		display: block;
		border-radius: 999px;
	}
	.art-nebula .a1 {
		width: 48%;
		background: var(--a);
	}
	.art-nebula .a2 {
		width: 31%;
		background: var(--b);
	}
	.art-nebula .a3 {
		width: 21%;
		background: rgba(255, 255, 255, 0.18);
	}

	/* ================================= Lumen ================================ */
	.art-lumen {
		background: radial-gradient(110% 110% at 78% 20%, #1b1745 0%, #0a0b1a 48%, #050507 100%);
	}
	.art-lumen .halo {
		position: absolute;
		width: 52cqw;
		height: 52cqw;
		right: -6cqw;
		top: 8cqw;
		border-radius: 50%;
		background: radial-gradient(circle at 40% 35%, var(--a), var(--b) 45%, transparent 70%);
		filter: blur(4cqw);
		opacity: 0.55;
	}
	.art-lumen .ring {
		position: absolute;
		width: 40cqw;
		height: 40cqw;
		right: -1cqw;
		top: 12cqw;
		border-radius: 50%;
		border: 1px solid rgba(255, 255, 255, 0.14);
		box-shadow: inset 0 0 6cqw rgba(81, 229, 255, 0.25);
	}
	.art-lumen .ring::after {
		content: '';
		position: absolute;
		inset: 14%;
		border-radius: 50%;
		border: 1px dashed rgba(255, 255, 255, 0.16);
	}
	.art-lumen .nav {
		position: absolute;
		top: 7%;
		left: 6%;
		right: 6%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		color: #f5f2ea;
	}
	.art-lumen .brand {
		display: flex;
		align-items: center;
		gap: 0.7cqw;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 2.2cqw;
		letter-spacing: -0.02em;
	}
	.art-lumen .brand i {
		width: 2cqw;
		height: 2cqw;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--a), var(--b));
		box-shadow: 0 0 1.6cqw var(--a);
		display: block;
	}
	.art-lumen .links {
		display: flex;
		gap: 1.6cqw;
	}
	.art-lumen .links i {
		width: 4.2cqw;
		height: 0.85cqw;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.22);
	}
	.art-lumen .nav-btn {
		padding: 0.85cqw 1.6cqw;
		border-radius: 999px;
		border: 1px solid rgba(255, 255, 255, 0.2);
		font-size: 1.15cqw;
		color: rgba(255, 255, 255, 0.8);
	}
	.art-lumen .copy {
		position: absolute;
		left: 6%;
		top: 23%;
		width: 62%;
	}
	.art-lumen .kicker {
		display: inline-block;
		font-family: var(--font-mono);
		font-size: 1.05cqw;
		letter-spacing: 0.18em;
		color: var(--a);
		padding: 0.55cqw 1cqw;
		border-radius: 999px;
		border: 1px solid color-mix(in srgb, var(--a) 35%, transparent);
		background: color-mix(in srgb, var(--a) 10%, transparent);
	}
	.art-lumen .headline {
		margin-top: 1.8cqw;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 7.2cqw;
		line-height: 0.94;
		letter-spacing: -0.035em;
		color: #f5f2ea;
	}
	.art-lumen .lines {
		margin-top: 2cqw;
		display: flex;
		flex-direction: column;
		gap: 0.8cqw;
	}
	.art-lumen .lines i {
		height: 1cqw;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.16);
		width: 82%;
	}
	.art-lumen .lines i:last-child {
		width: 56%;
	}
	.art-lumen .cta {
		display: inline-flex;
		align-items: center;
		gap: 0.7cqw;
		margin-top: 2.2cqw;
		padding: 1.1cqw 1.9cqw;
		border-radius: 999px;
		background: var(--a);
		color: #050507;
		font-weight: 800;
		font-size: 1.4cqw;
		box-shadow: 0 0 2.4cqw color-mix(in srgb, var(--a) 45%, transparent);
	}
	.art-lumen .cta b {
		font-weight: 800;
	}
	.art-lumen .coin-card {
		position: absolute;
		right: 6%;
		bottom: 12%;
		display: flex;
		align-items: center;
		gap: 1.2cqw;
		padding: 1.3cqw 1.6cqw;
		border-radius: 1.8cqw;
		background: rgba(10, 10, 20, 0.72);
		border: 1px solid rgba(255, 255, 255, 0.14);
		backdrop-filter: blur(10px);
		box-shadow: 0 3cqw 7cqw -2cqw rgba(0, 0, 0, 0.7);
	}
	.art-lumen .coin {
		width: 4.4cqw;
		height: 4.4cqw;
		border-radius: 50%;
		display: grid;
		place-items: center;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 2.2cqw;
		color: #050507;
		background: linear-gradient(135deg, var(--a), #fff);
	}
	.art-lumen .coin-meta {
		display: flex;
		flex-direction: column;
		gap: 0.35cqw;
	}
	.art-lumen .coin-meta strong {
		font-size: 1.3cqw;
		color: #f5f2ea;
	}
	.art-lumen .coin-meta small {
		font-size: 1.02cqw;
		color: rgba(245, 242, 234, 0.5);
	}
	.art-lumen .apy {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 2.1cqw;
		color: var(--a);
		line-height: 1;
	}
	.art-lumen .apy small {
		font-family: var(--font-mono);
		font-weight: 500;
		font-size: 0.9cqw;
		color: rgba(245, 242, 234, 0.45);
		margin-top: 0.35cqw;
		letter-spacing: 0.1em;
	}
	.art-lumen .mini-card {
		position: absolute;
		right: 8%;
		top: 20%;
		display: flex;
		align-items: center;
		gap: 1cqw;
		padding: 1.1cqw 1.4cqw;
		border-radius: 1.4cqw;
		background: rgba(255, 255, 255, 0.07);
		border: 1px solid rgba(255, 255, 255, 0.12);
		backdrop-filter: blur(10px);
	}
	.art-lumen .mini-card .dot {
		width: 1.4cqw;
		height: 1.4cqw;
		border-radius: 50%;
		background: var(--a);
		box-shadow: 0 0 1.2cqw var(--a);
	}
	.art-lumen .mini-card div {
		display: flex;
		flex-direction: column;
		gap: 0.25cqw;
	}
	.art-lumen .mini-card small {
		font-size: 1.02cqw;
		color: rgba(245, 242, 234, 0.5);
	}
	.art-lumen .mini-card strong {
		font-family: var(--font-display);
		font-size: 1.6cqw;
		color: #f5f2ea;
	}

	/* ================================= Bento ================================ */
	.art-bento {
		background: radial-gradient(120% 120% at 100% 0%, #2a160d 0%, #120d0b 45%, #08070a 100%);
	}
	.art-bento .glow {
		position: absolute;
		width: 40cqw;
		height: 40cqw;
		left: -10cqw;
		top: -12cqw;
		border-radius: 50%;
		background: var(--a);
		filter: blur(12cqw);
		opacity: 0.25;
	}
	.art-bento .head {
		position: absolute;
		top: 6%;
		left: 5.5%;
		right: 5.5%;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.art-bento .brand {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 3.4cqw;
		letter-spacing: -0.04em;
		color: #f5f2ea;
	}
	.art-bento .brand sup {
		font-size: 1.1cqw;
		vertical-align: super;
		color: var(--a);
		margin-left: 0.3cqw;
	}
	.art-bento .tag {
		font-family: var(--font-mono);
		font-size: 1.05cqw;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: rgba(245, 242, 234, 0.5);
	}
	.art-bento .grid {
		position: absolute;
		left: 5.5%;
		right: 5.5%;
		top: 21%;
		bottom: 7%;
		display: grid;
		grid-template-columns: 0.9fr 1.15fr 1.15fr 0.9fr;
		grid-template-rows: 1fr 1fr;
		gap: 1.2cqw;
	}
	.art-bento .tile {
		border-radius: 1.8cqw;
		padding: 1.5cqw;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		position: relative;
	}
	.art-bento .t1 {
		grid-column: 1;
		grid-row: 1;
		background: var(--a);
		color: #120d0b;
		justify-content: space-between;
	}
	.art-bento .t2 {
		grid-column: 2 / 4;
		grid-row: 1;
		background: #f5f2ea;
		color: #120d0b;
		justify-content: space-between;
	}
	.art-bento .t3 {
		grid-column: 4;
		grid-row: 1;
		background: var(--b);
		color: #120d0b;
		align-items: center;
		justify-content: center;
		gap: 0.8cqw;
	}
	.art-bento .t4 {
		grid-column: 1;
		grid-row: 2;
		background: rgba(255, 255, 255, 0.06);
		border: 1px solid rgba(255, 255, 255, 0.09);
		color: #f5f2ea;
		justify-content: space-between;
	}
	.art-bento .t5 {
		grid-column: 2;
		grid-row: 2;
		background: rgba(255, 255, 255, 0.06);
		border: 1px solid rgba(255, 255, 255, 0.09);
		color: #f5f2ea;
		justify-content: space-between;
	}
	.art-bento .t6 {
		grid-column: 3 / 5;
		grid-row: 2;
		background: linear-gradient(120deg, var(--a), var(--b));
		color: #120d0b;
		justify-content: space-between;
	}
	.art-bento .aster {
		font-size: 4.4cqw;
		line-height: 1;
	}
	.art-bento .t-small {
		font-family: var(--font-mono);
		font-size: 1.02cqw;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		opacity: 0.75;
	}
	.art-bento .t2 strong {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 3.1cqw;
		line-height: 0.98;
		letter-spacing: -0.03em;
	}
	.art-bento .pill {
		align-self: flex-start;
		font-size: 1.02cqw;
		font-weight: 700;
		padding: 0.6cqw 1.1cqw;
		border-radius: 999px;
		background: #120d0b;
		color: #f5f2ea;
	}
	.art-bento .smile {
		width: 6.4cqw;
		height: 6.4cqw;
		border-radius: 50%;
		background: #120d0b;
		position: relative;
		display: block;
	}
	.art-bento .smile i {
		position: absolute;
		top: 32%;
		width: 0.95cqw;
		height: 1.3cqw;
		border-radius: 999px;
		background: var(--b);
	}
	.art-bento .smile i:first-child {
		left: 28%;
	}
	.art-bento .smile i:last-of-type {
		right: 28%;
	}
	.art-bento .smile b {
		position: absolute;
		left: 28%;
		right: 28%;
		bottom: 20%;
		height: 1.7cqw;
		border-radius: 0 0 999px 999px;
		border: 0.65cqw solid var(--b);
		border-top: 0;
	}
	.art-bento .t3 small {
		font-family: var(--font-mono);
		font-size: 0.85cqw;
		font-weight: 500;
		letter-spacing: 0.04em;
		white-space: nowrap;
	}
	.art-bento .num {
		font-family: var(--font-mono);
		font-size: 1.2cqw;
		opacity: 0.6;
	}
	.art-bento .t-name {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 2.2cqw;
		letter-spacing: -0.02em;
	}

	/* ================================= Flow ================================= */
	.art-flow {
		background: radial-gradient(110% 110% at 18% 10%, #221545 0%, #0f0a1f 48%, #060509 100%);
	}
	.art-flow .blob {
		position: absolute;
		border-radius: 50%;
		filter: blur(9cqw);
		opacity: 0.5;
	}
	.art-flow .b1 {
		width: 38cqw;
		height: 38cqw;
		right: -8cqw;
		top: -12cqw;
		background: var(--b);
	}
	.art-flow .b2 {
		width: 32cqw;
		height: 32cqw;
		left: -10cqw;
		bottom: -14cqw;
		background: var(--a);
		opacity: 0.55;
	}
	.art-flow .app {
		position: absolute;
		inset: 9% 9% 8% 9%;
		display: flex;
		overflow: hidden;
		border-radius: 2.4cqw;
		background: rgba(10, 9, 20, 0.78);
		border: 1px solid rgba(255, 255, 255, 0.11);
		box-shadow: 0 4cqw 10cqw -2cqw rgba(0, 0, 0, 0.75);
		backdrop-filter: blur(8px);
	}
	.art-flow .side {
		width: 11%;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.8cqw;
		padding: 2.4cqw 0;
		border-right: 1px solid rgba(255, 255, 255, 0.07);
	}
	.art-flow .logo {
		width: 2.8cqw;
		height: 2.8cqw;
		border-radius: 0.9cqw;
		background: linear-gradient(135deg, var(--a), var(--b));
	}
	.art-flow .snav {
		width: 1.7cqw;
		height: 1.7cqw;
		border-radius: 0.55cqw;
		background: rgba(255, 255, 255, 0.12);
	}
	.art-flow .snav.on {
		background: var(--a);
		box-shadow: 0 0 1.4cqw var(--a);
	}
	.art-flow .spacer {
		flex: 1;
	}
	.art-flow .avatar {
		width: 2.4cqw;
		height: 2.4cqw;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.18);
	}
	.art-flow .main {
		flex: 1;
		padding: 2.2cqw 2.6cqw;
		display: flex;
		flex-direction: column;
		gap: 1.4cqw;
		min-width: 0;
	}
	.art-flow .top {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
	}
	.art-flow .top div {
		display: flex;
		flex-direction: column;
		gap: 0.4cqw;
	}
	.art-flow .top small {
		font-size: 1.12cqw;
		color: rgba(245, 242, 234, 0.48);
	}
	.art-flow .top strong {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 3.4cqw;
		letter-spacing: -0.03em;
		color: #f5f2ea;
		line-height: 1;
	}
	.art-flow .delta {
		font-family: var(--font-mono);
		font-size: 1.05cqw;
		color: var(--a);
		background: color-mix(in srgb, var(--a) 14%, transparent);
		border: 1px solid color-mix(in srgb, var(--a) 30%, transparent);
		padding: 0.5cqw 0.9cqw;
		border-radius: 999px;
	}
	.art-flow .chart {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		border: 1px solid rgba(255, 255, 255, 0.07);
		background: rgba(255, 255, 255, 0.025);
		border-radius: 1.4cqw;
		padding: 1.4cqw 1.6cqw 1.2cqw;
	}
	.art-flow .chart-head {
		display: flex;
		justify-content: space-between;
		font-size: 1.08cqw;
		color: rgba(245, 242, 234, 0.55);
	}
	.art-flow .mono {
		font-family: var(--font-mono);
		color: var(--a);
	}
	.art-flow .bars {
		flex: 1;
		min-height: 0;
		display: flex;
		align-items: flex-end;
		gap: 1.1cqw;
		padding-top: 1.2cqw;
	}
	.art-flow .bars i {
		flex: 1;
		border-radius: 0.5cqw 0.5cqw 0.2cqw 0.2cqw;
		background: rgba(255, 255, 255, 0.13);
	}
	.art-flow .bars i:nth-child(6) {
		background: linear-gradient(to top, var(--a), var(--b));
		box-shadow: 0 0 1.6cqw color-mix(in srgb, var(--a) 45%, transparent);
	}
	.art-flow .tx {
		display: flex;
		align-items: center;
		gap: 1.1cqw;
		padding: 0.8cqw 1cqw;
		border-radius: 1.2cqw;
		border: 1px solid rgba(255, 255, 255, 0.06);
		background: rgba(255, 255, 255, 0.02);
	}
	.art-flow .tx-ic {
		width: 2.9cqw;
		height: 2.9cqw;
		border-radius: 0.9cqw;
		flex: none;
	}
	.art-flow .i1 {
		background: linear-gradient(135deg, #ffb86b, #ff7a59);
	}
	.art-flow .i2 {
		background: linear-gradient(135deg, var(--a), var(--b));
	}
	.art-flow .tx div {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.25cqw;
	}
	.art-flow .tx b {
		font-size: 1.15cqw;
		font-weight: 700;
		color: #f5f2ea;
	}
	.art-flow .tx small {
		font-size: 0.98cqw;
		color: rgba(245, 242, 234, 0.42);
	}
	.art-flow .amt {
		font-family: var(--font-mono);
		font-size: 1.1cqw;
		color: #f5f2ea;
	}
	.art-flow .amt.plus {
		color: var(--a);
	}

	/* ================================= KosKu ================================ */
	.art-kosku {
		background: #08110f;
	}
	.art-kosku .map {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(90% 90% at 80% 20%, color-mix(in srgb, var(--b) 22%, transparent), transparent 60%),
			linear-gradient(160deg, #0b1917 0%, #07100f 60%, #050908 100%);
	}
	.art-kosku .map::before {
		content: '';
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
		background-size: 4.5cqw 4.5cqw;
	}
	.art-kosku .block {
		position: absolute;
		border-radius: 1cqw;
		background: rgba(255, 255, 255, 0.045);
		border: 1px solid rgba(255, 255, 255, 0.05);
	}
	.art-kosku .b1 {
		width: 14cqw;
		height: 9cqw;
		top: 12%;
		right: 8%;
	}
	.art-kosku .b2 {
		width: 10cqw;
		height: 12cqw;
		top: 14%;
		left: 9%;
	}
	.art-kosku .b3 {
		width: 16cqw;
		height: 8cqw;
		bottom: 10%;
		right: 16%;
	}
	.art-kosku .b4 {
		width: 8cqw;
		height: 8cqw;
		top: 44%;
		left: 32%;
	}
	.art-kosku .b5 {
		width: 9cqw;
		height: 14cqw;
		bottom: 8%;
		left: 6%;
	}
	.art-kosku .road {
		position: absolute;
		display: block;
		height: 1.4cqw;
		background: rgba(255, 255, 255, 0.09);
		border-radius: 999px;
	}
	.art-kosku .r1 {
		width: 120%;
		top: 38%;
		left: -10%;
		transform: rotate(-9deg);
	}
	.art-kosku .r2 {
		width: 80%;
		top: 60%;
		left: 20%;
		transform: rotate(14deg);
	}
	.art-kosku .r3 {
		width: 70%;
		top: 20%;
		left: 40%;
		transform: rotate(64deg);
	}
	.art-kosku .pin {
		position: absolute;
		width: 2.2cqw;
		height: 2.2cqw;
		border-radius: 50% 50% 50% 0;
		transform: rotate(-45deg);
		background: var(--a);
		box-shadow: 0 0 2cqw color-mix(in srgb, var(--a) 55%, transparent);
		border: 0.35cqw solid #08110f;
	}
	.art-kosku .p1 {
		top: 26%;
		right: 22%;
	}
	.art-kosku .p2 {
		top: 48%;
		left: 44%;
		background: var(--b);
	}
	.art-kosku .p3 {
		bottom: 22%;
		right: 30%;
	}
	.art-kosku .top {
		position: absolute;
		top: 6%;
		left: 6%;
		right: 6%;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.art-kosku .brand {
		display: flex;
		align-items: center;
		gap: 0.7cqw;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 2.2cqw;
		color: #f5f2ea;
		letter-spacing: -0.02em;
	}
	.art-kosku .brand i {
		width: 1.9cqw;
		height: 1.9cqw;
		border-radius: 0.6cqw;
		background: var(--a);
		display: block;
	}
	.art-kosku .loc {
		font-family: var(--font-mono);
		font-size: 1.02cqw;
		color: rgba(245, 242, 234, 0.55);
		padding: 0.55cqw 1cqw;
		border-radius: 999px;
		background: rgba(5, 9, 8, 0.6);
		border: 1px solid rgba(255, 255, 255, 0.09);
	}
	.art-kosku .search {
		position: absolute;
		top: 15%;
		left: 6%;
		right: 6%;
		display: flex;
		align-items: center;
		gap: 1cqw;
		padding: 1.3cqw 1.6cqw;
		border-radius: 1.4cqw;
		background: rgba(7, 14, 13, 0.82);
		border: 1px solid rgba(255, 255, 255, 0.12);
		backdrop-filter: blur(10px);
		color: rgba(245, 242, 234, 0.72);
		font-size: 1.25cqw;
		box-shadow: 0 2cqw 5cqw -2cqw rgba(0, 0, 0, 0.6);
	}
	.art-kosku .mag {
		width: 1.5cqw;
		height: 1.5cqw;
		border-radius: 50%;
		border: 0.28cqw solid var(--a);
		position: relative;
		flex: none;
	}
	.art-kosku .mag::after {
		content: '';
		position: absolute;
		width: 0.8cqw;
		height: 0.28cqw;
		background: var(--a);
		transform: rotate(45deg);
		right: -0.7cqw;
		bottom: -0.2cqw;
		border-radius: 99px;
	}
	.art-kosku .filter {
		margin-left: auto;
		width: 2.4cqw;
		height: 2.4cqw;
		border-radius: 0.7cqw;
		border: 1px solid rgba(255, 255, 255, 0.14);
		flex: none;
	}
	.art-kosku .card {
		position: absolute;
		left: 6%;
		right: 6%;
		bottom: 6%;
		display: flex;
		align-items: center;
		gap: 1.3cqw;
		padding: 1.3cqw;
		border-radius: 1.8cqw;
		background: rgba(9, 16, 15, 0.86);
		border: 1px solid rgba(255, 255, 255, 0.12);
		backdrop-filter: blur(12px);
		box-shadow: 0 3cqw 8cqw -2cqw rgba(0, 0, 0, 0.75);
	}
	.art-kosku .thumb {
		width: 9cqw;
		height: 7.2cqw;
		border-radius: 1.2cqw;
		flex: none;
		background: linear-gradient(
			135deg,
			color-mix(in srgb, var(--a) 78%, #000),
			color-mix(in srgb, var(--b) 62%, #000)
		);
		position: relative;
		overflow: hidden;
	}
	.art-kosku .thumb::before {
		content: '';
		position: absolute;
		width: 5cqw;
		height: 5cqw;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.25);
		top: -2.2cqw;
		right: -1.6cqw;
	}
	.art-kosku .thumb::after {
		content: '';
		position: absolute;
		left: 1.4cqw;
		bottom: 1.2cqw;
		width: 2.6cqw;
		height: 2.6cqw;
		border-radius: 0.5cqw;
		background: rgba(5, 9, 8, 0.55);
	}
	.art-kosku .info {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.4cqw;
		min-width: 0;
	}
	.art-kosku .info strong {
		font-family: var(--font-display);
		font-size: 1.75cqw;
		color: #f5f2ea;
		letter-spacing: -0.01em;
	}
	.art-kosku .info small {
		font-size: 1.02cqw;
		color: rgba(245, 242, 234, 0.48);
	}
	.art-kosku .price {
		font-family: var(--font-mono);
		font-size: 1.15cqw;
		color: var(--a);
	}
	.art-kosku .price em {
		font-style: normal;
		color: rgba(245, 242, 234, 0.42);
	}
	.art-kosku .rating {
		align-self: flex-start;
		font-size: 1.02cqw;
		font-family: var(--font-mono);
		color: #050507;
		background: var(--a);
		font-weight: 600;
		padding: 0.45cqw 0.8cqw;
		border-radius: 999px;
	}

	/* ================================= Verse ================================ */
	.art-verse {
		background: radial-gradient(110% 110% at 85% 8%, #2a1230 0%, #100a18 48%, #050508 100%);
	}
	.art-verse .glow {
		position: absolute;
		width: 46cqw;
		height: 46cqw;
		left: -10cqw;
		bottom: -16cqw;
		border-radius: 50%;
		background: var(--a);
		filter: blur(12cqw);
		opacity: 0.3;
	}
	.art-verse .top {
		position: absolute;
		top: 7%;
		left: 6%;
		right: 6%;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.art-verse .vlogo {
		display: flex;
		align-items: center;
		gap: 0.7cqw;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 2.3cqw;
		color: #f5f2ea;
		letter-spacing: -0.03em;
	}
	.art-verse .vlogo i {
		width: 1.8cqw;
		height: 1.8cqw;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--a), var(--b));
		display: block;
	}
	.art-verse .vnav {
		display: flex;
		gap: 1.6cqw;
	}
	.art-verse .vnav em {
		display: block;
		width: 4cqw;
		height: 0.8cqw;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.2);
	}
	.art-verse .vbtn {
		font-size: 1.08cqw;
		font-weight: 700;
		padding: 0.75cqw 1.4cqw;
		border-radius: 999px;
		background: #f5f2ea;
		color: #0a0710;
	}
	.art-verse .gallery {
		position: absolute;
		left: 6%;
		right: 6%;
		top: 22%;
		bottom: 8%;
		display: grid;
		grid-template-columns: 1.15fr 0.9fr 1fr;
		gap: 1.5cqw;
		align-items: center;
	}
	.art-verse .nft {
		display: flex;
		flex-direction: column;
		gap: 1cqw;
		padding: 1cqw;
		border-radius: 1.7cqw;
		background: rgba(255, 255, 255, 0.045);
		border: 1px solid rgba(255, 255, 255, 0.09);
		backdrop-filter: blur(6px);
	}
	.art-verse .n1 {
		transform: translateY(2.2cqw);
	}
	.art-verse .n2 {
		transform: translateY(-2.4cqw);
	}
	.art-verse .n3 {
		transform: translateY(2.8cqw);
	}
	.art-verse .n3 .shape {
		height: 15cqw;
	}
	.art-verse .n2 .shape {
		height: 15cqw;
	}
	.art-verse .shape {
		height: 17cqw;
		border-radius: 1.2cqw;
		position: relative;
		overflow: hidden;
	}
	.art-verse .s1 {
		background: radial-gradient(circle at 30% 30%, #ffd1e8, var(--a) 45%, #3a1444 100%);
	}
	.art-verse .s1::before {
		content: '';
		position: absolute;
		width: 9cqw;
		height: 9cqw;
		border-radius: 50%;
		background: radial-gradient(circle at 35% 30%, #fff, var(--b) 55%, #1a0b2e 100%);
		left: 20%;
		top: 22%;
		box-shadow: 0 0 3cqw rgba(255, 255, 255, 0.35);
	}
	.art-verse .s2 {
		background: linear-gradient(150deg, #1b1040 0%, var(--b) 58%, #ff9de0 100%);
	}
	.art-verse .s2::before {
		content: '';
		position: absolute;
		inset: 18%;
		border-radius: 2.4cqw;
		background: repeating-linear-gradient(
			45deg,
			rgba(255, 255, 255, 0.34) 0 1cqw,
			transparent 1cqw 2.4cqw
		);
		transform: rotate(8deg);
	}
	.art-verse .s3 {
		background: linear-gradient(160deg, #07222a, #0c5e63 50%, var(--a) 130%);
	}
	.art-verse .s3::before {
		content: '';
		position: absolute;
		width: 10cqw;
		height: 10cqw;
		border-radius: 50%;
		left: 22%;
		top: 18%;
		background: radial-gradient(circle at 35% 35%, #fff, var(--a) 35%, transparent 70%);
		opacity: 0.9;
	}
	.art-verse .meta {
		display: flex;
		flex-direction: column;
		gap: 0.2cqw;
		padding: 0 0.5cqw 0.3cqw;
	}
	.art-verse .meta b {
		font-family: var(--font-display);
		font-size: 1.22cqw;
		font-weight: 700;
		color: #f5f2ea;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.art-verse .meta small {
		font-family: var(--font-mono);
		font-size: 0.95cqw;
		color: var(--a);
	}
</style>
