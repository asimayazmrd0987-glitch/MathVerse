# Circuit laboratory • MathVerse 24

Open **MathVerse-v24-Offline.html** and choose **Open circuit lab**. On a hosted copy, use the link ending in `#circuit-lab`. The earlier DC circuits lesson still uses `#circuits`.

## First experiment • Where does the current go?

Load **Mixed network**. Leave S1 closed. Predict what will happen to the current in R1 when S1 opens. Then check your reasoning.

1. **Select** R1. The meter reads 4 V from A to B and 40 mA through the 100 Ω resistor. Ohm’s law gives 4 / 100 = 0.04 A.
2. Choose **Probe** and tap H, then M. The voltage is 8 V. Swap the probes and the sign reverses. The red pin is measured relative to the black pin. The current display continues to refer to the selected branch.
3. Open **1 · Junctions**. Pick the junction that includes C and use **Trace on board**. Wires and closed switches join pins into one electrical node. The current arriving through R1 must leave through R2 and R3. Dividing 8 V by 300 Ω and 600 Ω gives about 26.67 mA and 13.33 mA. Their sum is 40 mA. This is Kirchhoff’s current law (KCL).
4. Open **2 · Loops** and trace the path through the battery, R1 and R2. Around that loop, the voltage rise balances the two drops. The signed sum is 12 − 4 − 8 = 0 V. Walking the other way reverses every sign and still gives zero. This is Kirchhoff’s voltage law (KVL).
5. In **3 · Solve**, press **Next step** to see how each row of the simultaneous equations changes. **Final values** jumps to the answers. **4 · Verify** checks the result. The battery supplies 12 × 0.04 = 0.48 W, matching the combined resistor power.
6. Select **S1** between D and E and press **Open switch**. The meter shows 0 mA through the gap and 9 V across it. Now select R1. Only the 100 Ω and 300 Ω resistors carry current, so the current falls to 12 / 400 = 0.03 A. An open switch can have a voltage across it even when no current passes through.

## Second experiment • Build from scratch

1. Choose **New circuit**. Select **Battery** and tap F then K. Use 12 V. The first pin is positive.
2. Select **Resistor** and tap A then B. Set the resistance to 300 Ω and press **Apply**.
3. Select **Wire**. Connect F to A, B to L, and L to K. The long run connects to G along the way. Use two straight runs for a corner.
4. Select the resistor. Expect 12 V and 40 mA. Double its resistance to 600 Ω and check for 20 mA. Reverse the resistor reference and explain why the signed current changes. Reversing a battery changes the physical polarity.
5. Try the **Bridge circuit**. Predict whether any current crosses the bridge. Change the 300 Ω resistor to 200 Ω, making both divider ratios equal. Compare the voltage at G and I and check that the bridge current falls to zero.

## Take your work with you

- **Save circuit file** downloads a JSON layout. Use **Load circuit file** to continue on another computer. Save before changing examples or closing the browser.
- **Export CSV** saves branch readings for a spreadsheet. Voltages are in volts, currents in amperes and power in watts. A negative power means energy is supplied.
- **Lab report** generates an HTML report you can open and print to PDF.

## Model limits

The 20 pins accept one component per adjacent horizontal or vertical pair. A long wire connects every pin on its path. There are no insulated crossovers. Battery range is 0.1–100 V and resistance range is 1 Ω–1 MΩ. The simulation assumes ideal DC sources, linear resistors, zero-resistance wires and closed switches, and non-loading measurements. It models steady state only. It does not simulate switching transients, AC waveforms, heating or real component limits.

Disconnected networks have independent voltage references. A voltage between them is undefined. An ideal short across a source is inconsistent. A loop of ideal links can leave individual currents undetermined. Remove the redundant path or insert a resistor. Small differences in displayed sums may come from rounding.
