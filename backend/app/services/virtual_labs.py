"""
Virtual Lab Simulations for interactive learning.
"""

import math
import logging
from typing import Dict, List, Any, Optional, Tuple
from dataclasses import dataclass

logger = logging.getLogger(__name__)


@dataclass
class SimulationResult:
    """Result from a simulation run."""
    data: Dict[str, Any]
    chart_data: List[Dict[str, Any]]
    explanation: str
    success: bool
    error: Optional[str] = None


class TitrationSimulation:
    """
    Chemistry Titration Simulation.
    Simulates acid-base titration with pH curve.
    """
    
    def __init__(self):
        self.name = "Acid-Base Titration"
        self.description = "Simulate titration of acid with base and observe pH changes"
        self.subject = "Chemistry"
    
    def get_parameters(self) -> List[Dict[str, Any]]:
        """Get adjustable parameters for the simulation."""
        return [
            {
                "id": "acid_conc",
                "name": "Acid Concentration (M)",
                "type": "slider",
                "min": 0.01,
                "max": 1.0,
                "step": 0.01,
                "default": 0.1,
                "unit": "M"
            },
            {
                "id": "base_conc",
                "name": "Base Concentration (M)",
                "type": "slider",
                "min": 0.01,
                "max": 1.0,
                "step": 0.01,
                "default": 0.1,
                "unit": "M"
            },
            {
                "id": "acid_volume",
                "name": "Acid Volume (mL)",
                "type": "slider",
                "min": 10,
                "max": 100,
                "step": 5,
                "default": 25,
                "unit": "mL"
            },
            {
                "id": "pka",
                "name": "pKa of Acid",
                "type": "slider",
                "min": 1,
                "max": 10,
                "step": 0.5,
                "default": 4.76,
                "unit": ""
            }
        ]
    
    def run(self, params: Dict[str, float]) -> SimulationResult:
        """Run the titration simulation."""
        try:
            acid_conc = params.get('acid_conc', 0.1)
            base_conc = params.get('base_conc', 0.1)
            acid_volume = params.get('acid_volume', 25)
            pka = params.get('pka', 4.76)
            
            # Calculate equivalence point
            equiv_volume = (acid_conc * acid_volume) / base_conc
            
            # Generate titration curve
            chart_data = []
            base_volumes = [i * equiv_volume / 50 for i in range(101)]
            
            for v_base in base_volumes:
                moles_acid = acid_conc * acid_volume / 1000
                moles_base = base_conc * v_base / 1000
                
                total_volume = (acid_volume + v_base) / 1000
                
                if moles_base < moles_acid:
                    # Before equivalence
                    remaining_acid = moles_acid - moles_base
                    salt_formed = moles_base
                    
                    if remaining_acid > 0:
                        ph = pka + math.log10(salt_formed / remaining_acid)
                    else:
                        ph = pka
                        
                elif abs(moles_base - moles_acid) < 1e-10:
                    # At equivalence
                    ph = 7 + 0.5 * (pka + math.log10(acid_conc * acid_volume / (acid_volume + v_base)))
                    
                else:
                    # After equivalence
                    excess_base = moles_base - moles_acid
                    oh_conc = excess_base / total_volume
                    poh = -math.log10(oh_conc)
                    ph = 14 - poh
                
                chart_data.append({
                    "base_volume": round(v_base, 2),
                    "ph": round(ph, 2)
                })
            
            return SimulationResult(
                data={
                    "equivalence_point": round(equiv_volume, 2),
                    "ph_at_equivalence": 7.0,
                    "initial_ph": round(chart_data[0]['ph'], 2),
                    "final_ph": round(chart_data[-1]['ph'], 2)
                },
                chart_data=chart_data,
                explanation=f"""
                Titration Results:
                - Equivalence point reached at {round(equiv_volume, 2)} mL of base
                - Initial pH: {round(chart_data[0]['ph'], 2)}
                - Final pH: {round(chart_data[-1]['ph'], 2)}
                
                The pH curve shows the characteristic S-shape of an acid-base titration.
                The steep rise near the equivalence point indicates the rapid pH change.
                """,
                success=True
            )
            
        except Exception as e:
            logger.error(f"Titration simulation error: {e}")
            return SimulationResult(
                data={},
                chart_data=[],
                explanation="",
                success=False,
                error=str(e)
            )


class ProjectileMotionSimulation:
    """
    Physics Projectile Motion Simulation.
    Simulates projectile trajectory with adjustable parameters.
    """
    
    def __init__(self):
        self.name = "Projectile Motion"
        self.description = "Simulate projectile trajectory with adjustable angle and velocity"
        self.subject = "Physics"
        self.g = 9.81  # Gravity (m/s²)
    
    def get_parameters(self) -> List[Dict[str, Any]]:
        """Get adjustable parameters."""
        return [
            {
                "id": "velocity",
                "name": "Initial Velocity",
                "type": "slider",
                "min": 5,
                "max": 50,
                "step": 1,
                "default": 20,
                "unit": "m/s"
            },
            {
                "id": "angle",
                "name": "Launch Angle",
                "type": "slider",
                "min": 0,
                "max": 90,
                "step": 1,
                "default": 45,
                "unit": "degrees"
            },
            {
                "id": "height",
                "name": "Initial Height",
                "type": "slider",
                "min": 0,
                "max": 50,
                "step": 1,
                "default": 0,
                "unit": "m"
            }
        ]
    
    def run(self, params: Dict[str, float]) -> SimulationResult:
        """Run projectile motion simulation."""
        try:
            v0 = params.get('velocity', 20)
            angle_deg = params.get('angle', 45)
            h0 = params.get('height', 0)
            
            angle_rad = math.radians(angle_deg)
            vx = v0 * math.cos(angle_rad)
            vy = v0 * math.sin(angle_rad)
            
            # Calculate trajectory points
            chart_data = []
            dt = 0.05  # Time step
            t = 0
            
            while True:
                x = vx * t
                y = h0 + vy * t - 0.5 * self.g * t * t
                
                if y < 0:
                    # Interpolate final point
                    if len(chart_data) > 0:
                        t_final = (-vy - math.sqrt(vy*vy + 2*self.g*h0)) / (-self.g)
                        x_final = vx * t_final
                        chart_data.append({
                            "x": round(x_final, 2),
                            "y": 0,
                            "t": round(t_final, 2)
                        })
                    break
                
                chart_data.append({
                    "x": round(x, 2),
                    "y": round(y, 2),
                    "t": round(t, 2)
                })
                
                t += dt
            
            # Calculate key metrics
            range_m = chart_data[-1]['x'] if chart_data else 0
            max_height = max([p['y'] for p in chart_data]) if chart_data else 0
            flight_time = chart_data[-1]['t'] if chart_data else 0
            
            return SimulationResult(
                data={
                    "range": round(range_m, 2),
                    "max_height": round(max_height, 2),
                    "flight_time": round(flight_time, 2),
                    "velocity": v0,
                    "angle": angle_deg
                },
                chart_data=chart_data,
                explanation=f"""
                Projectile Motion Results:
                - Range: {round(range_m, 2)} meters
                - Maximum Height: {round(max_height, 2)} meters
                - Flight Time: {round(flight_time, 2)} seconds
                
                At {angle_deg}° with initial velocity {v0} m/s:
                - Horizontal velocity (constant): {round(vx, 2)} m/s
                - Initial vertical velocity: {round(vy, 2)} m/s
                
                The trajectory follows a parabolic path due to constant 
                horizontal velocity and gravitational acceleration downward.
                """,
                success=True
            )
            
        except Exception as e:
            logger.error(f"Projectile motion simulation error: {e}")
            return SimulationResult(
                data={},
                chart_data=[],
                explanation="",
                success=False,
                error=str(e)
            )


class LogicGateSimulation:
    """
    Electronics Logic Gate Simulator.
    Simulates basic logic gates with truth tables.
    """
    
    def __init__(self):
        self.name = "Logic Gate Simulator"
        self.description = "Simulate AND, OR, NOT, NAND, NOR, XOR logic gates"
        self.subject = "Electronics"
    
    def get_parameters(self) -> List[Dict[str, Any]]:
        """Get adjustable parameters."""
        return [
            {
                "id": "gate_type",
                "name": "Gate Type",
                "type": "select",
                "options": ["AND", "OR", "NOT", "NAND", "NOR", "XOR"],
                "default": "AND"
            },
            {
                "id": "input_a",
                "name": "Input A",
                "type": "toggle",
                "default": 0
            },
            {
                "id": "input_b",
                "name": "Input B",
                "type": "toggle",
                "default": 0
            }
        ]
    
    def _compute_gate(self, gate_type: str, a: int, b: int = 0) -> int:
        """Compute logic gate output."""
        if gate_type == "AND":
            return a & b
        elif gate_type == "OR":
            return a | b
        elif gate_type == "NOT":
            return 1 - a
        elif gate_type == "NAND":
            return 1 - (a & b)
        elif gate_type == "NOR":
            return 1 - (a | b)
        elif gate_type == "XOR":
            return a ^ b
        return 0
    
    def run(self, params: Dict[str, Any]) -> SimulationResult:
        """Run logic gate simulation."""
        try:
            gate_type = params.get('gate_type', 'AND')
            input_a = params.get('input_a', 0)
            input_b = params.get('input_b', 0)
            
            # Generate truth table
            truth_table = []
            for a in [0, 1]:
                for b in [0, 1]:
                    output = self._compute_gate(gate_type, a, b)
                    truth_table.append({
                        "input_a": a,
                        "input_b": b,
                        "output": output,
                        "is_current": (a == input_a and b == input_b)
                    })
            
            # Current output
            current_output = self._compute_gate(gate_type, input_a, input_b)
            
            # Gate descriptions
            descriptions = {
                "AND": "Output is HIGH (1) only when BOTH inputs are HIGH",
                "OR": "Output is HIGH (1) when EITHER input is HIGH",
                "NOT": "Output is the OPPOSITE of the input",
                "NAND": "Output is LOW (0) only when BOTH inputs are HIGH",
                "NOR": "Output is LOW (0) when EITHER input is HIGH",
                "XOR": "Output is HIGH (1) when inputs are DIFFERENT"
            }
            
            return SimulationResult(
                data={
                    "gate_type": gate_type,
                    "input_a": input_a,
                    "input_b": input_b,
                    "output": current_output,
                    "description": descriptions.get(gate_type, "")
                },
                chart_data=truth_table,
                explanation=f"""
                {gate_type} Gate Simulation:
                
                Current State:
                - Input A: {input_a}
                - Input B: {input_b}
                - Output: {current_output}
                
                {descriptions.get(gate_type, "")}
                
                The truth table shows all possible input combinations 
                and their corresponding outputs for the {gate_type} gate.
                """,
                success=True
            )
            
        except Exception as e:
            logger.error(f"Logic gate simulation error: {e}")
            return SimulationResult(
                data={},
                chart_data=[],
                explanation="",
                success=False,
                error=str(e)
            )


class NeuronSimulation:
    """
    Biology Neuron Action Potential Simulation.
    Simulates the electrical activity of a neuron.
    """
    
    def __init__(self):
        self.name = "Neuron Action Potential"
        self.description = "Simulate the electrical signals in a neuron"
        self.subject = "Biology"
    
    def get_parameters(self) -> List[Dict[str, Any]]:
        """Get adjustable parameters."""
        return [
            {
                "id": "stimulus",
                "name": "Stimulus Strength",
                "type": "slider",
                "min": 0,
                "max": 100,
                "step": 5,
                "default": 50,
                "unit": "mV"
            },
            {
                "id": "threshold",
                "name": "Threshold Potential",
                "type": "slider",
                "min": -80,
                "max": -40,
                "step": 5,
                "default": -55,
                "unit": "mV"
            }
        ]
    
    def run(self, params: Dict[str, float]) -> SimulationResult:
        """Run neuron action potential simulation."""
        try:
            stimulus = params.get('stimulus', 50)
            threshold = params.get('threshold', -55)
            
            resting_potential = -70  # mV
            peak_potential = 40  # mV
            
            # Generate membrane potential over time
            chart_data = []
            time_points = [i * 0.5 for i in range(41)]  # 0 to 20 ms
            
            fired = False
            for t in time_points:
                if t < 5:
                    # Resting state
                    v = resting_potential
                elif t < 8:
                    # Stimulus applied
                    v = resting_potential + (stimulus / 100) * 30 * (t - 5) / 3
                    if v >= threshold and not fired:
                        fired = True
                elif t < 12:
                    # Depolarization
                    if fired:
                        progress = (t - 8) / 4
                        v = threshold + (peak_potential - threshold) * math.sin(progress * math.pi / 2)
                    else:
                        v = resting_potential
                elif t < 18:
                    # Repolarization and hyperpolarization
                    if fired:
                        progress = (t - 12) / 6
                        v = peak_potential - (peak_potential - resting_potential + 10) * progress
                    else:
                        v = resting_potential
                else:
                    # Return to resting
                    if fired:
                        v = resting_potential - 10 + 10 * (t - 18) / 2
                    else:
                        v = resting_potential
                
                chart_data.append({
                    "time": round(t, 1),
                    "potential": round(v, 1),
                    "threshold": threshold
                })
            
            return SimulationResult(
                data={
                    "resting_potential": resting_potential,
                    "threshold": threshold,
                    "peak_potential": peak_potential if fired else None,
                    "action_potential_fired": fired,
                    "stimulus_applied": stimulus
                },
                chart_data=chart_data,
                explanation=f"""
                Neuron Action Potential Results:
                
                {'Action potential FIRED!' if fired else 'Action potential did NOT fire'}
                
                Key Values:
                - Resting Potential: {resting_potential} mV
                - Threshold: {threshold} mV
                - Stimulus Applied: {stimulus} mV
                {f'- Peak Potential: {peak_potential} mV' if fired else ''}
                
                The graph shows how the membrane potential changes over time:
                1. Resting state (-70 mV)
                2. Stimulus application (graded potential)
                3. {'Depolarization (Na+ influx)' if fired else 'Sub-threshold response'}
                4. {'Repolarization (K+ efflux)' if fired else ''}
                5. {'Hyperpolarization' if fired else ''}
                6. Return to resting potential
                """,
                success=True
            )
            
        except Exception as e:
            logger.error(f"Neuron simulation error: {e}")
            return SimulationResult(
                data={},
                chart_data=[],
                explanation="",
                success=False,
                error=str(e)
            )


# Registry of all simulations
SIMULATIONS = {
    "titration": TitrationSimulation(),
    "projectile": ProjectileMotionSimulation(),
    "logic_gate": LogicGateSimulation(),
    "neuron": NeuronSimulation(),
}


def get_simulation(sim_id: str) -> Optional[Any]:
    """Get a simulation by ID."""
    return SIMULATIONS.get(sim_id)


def get_all_simulations() -> List[Dict[str, Any]]:
    """Get list of all available simulations."""
    return [
        {
            "id": sim_id,
            "name": sim.name,
            "description": sim.description,
            "subject": sim.subject
        }
        for sim_id, sim in SIMULATIONS.items()
    ]
