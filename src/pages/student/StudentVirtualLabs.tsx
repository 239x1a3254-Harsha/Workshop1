import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  FlaskConical, Rocket, Cpu, Brain, Play, RotateCcw,
  Beaker, Activity, Zap, Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { StudentLayout } from '@/components/layouts/StudentLayout';
import { toast } from 'sonner';

// Simulation result interface for future use
// interface SimulationResult {
//   data: number[][];
//   labels: string[];
//   conclusion: string;
// }

// Titration Simulation
const TitrationLab: React.FC = () => {
  const [acidConc, setAcidConc] = useState(0.1);
  const [acidVol, setAcidVol] = useState(25);
  const [baseConc, setBaseConc] = useState(0.1);
  const [isRunning, setIsRunning] = useState(false);
  const [phData, setPhData] = useState<number[]>([]);
  const [volumeData, setVolumeData] = useState<number[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const runSimulation = () => {
    setIsRunning(true);
    setPhData([]);
    setVolumeData([]);

    const equivalencePoint = (acidConc * acidVol) / baseConc;
    const data: number[] = [];
    const volumes: number[] = [];

    for (let v = 0; v <= equivalencePoint * 2; v += 0.5) {
      let ph: number;
      if (v < equivalencePoint) {
        const remainingAcid = (acidConc * acidVol - baseConc * v) / (acidVol + v);
        ph = -Math.log10(remainingAcid);
      } else if (v === equivalencePoint) {
        ph = 7;
      } else {
        const excessBase = (baseConc * v - acidConc * acidVol) / (acidVol + v);
        ph = 14 + Math.log10(excessBase);
      }
      data.push(Math.min(Math.max(ph, 1), 14));
      volumes.push(v);
    }

    let step = 0;
    const interval = setInterval(() => {
      if (step >= data.length) {
        clearInterval(interval);
        setIsRunning(false);
        toast.success('Titration complete!');
        return;
      }
      setPhData(prev => [...prev, data[step]]);
      setVolumeData(prev => [...prev, volumes[step]]);
      step++;
    }, 50);
  };

  useEffect(() => {
    if (canvasRef.current && phData.length > 0) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw axes
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(50, 20);
      ctx.lineTo(50, 250);
      ctx.lineTo(550, 250);
      ctx.stroke();

      // Labels
      ctx.fillStyle = '#64748b';
      ctx.font = '12px sans-serif';
      ctx.fillText('pH', 15, 135);
      ctx.fillText('Volume of Base (mL)', 250, 280);

      // Y-axis labels
      for (let i = 1; i <= 14; i += 2) {
        const y = 250 - (i / 14) * 230;
        ctx.fillText(i.toString(), 30, y);
        ctx.beginPath();
        ctx.moveTo(45, y);
        ctx.lineTo(50, y);
        ctx.stroke();
      }

      // Plot data
      if (phData.length > 1) {
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        ctx.beginPath();

        const maxVol = Math.max(...volumeData);
        phData.forEach((ph, i) => {
          const x = 50 + (volumeData[i] / maxVol) * 500;
          const y = 250 - (ph / 14) * 230;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Draw current point
        const lastX = 50 + (volumeData[volumeData.length - 1] / maxVol) * 500;
        const lastY = 250 - (phData[phData.length - 1] / 14) * 230;
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(lastX, lastY, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [phData, volumeData]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Acid Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Concentration (M)</Label>
              <Input
                type="number"
                step="0.01"
                value={acidConc}
                onChange={(e) => setAcidConc(parseFloat(e.target.value))}
                disabled={isRunning}
              />
            </div>
            <div className="space-y-2">
              <Label>Volume (mL)</Label>
              <Input
                type="number"
                value={acidVol}
                onChange={(e) => setAcidVol(parseFloat(e.target.value))}
                disabled={isRunning}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Base Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Concentration (M)</Label>
              <Input
                type="number"
                step="0.01"
                value={baseConc}
                onChange={(e) => setBaseConc(parseFloat(e.target.value))}
                disabled={isRunning}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={runSimulation}
              disabled={isRunning}
              className="w-full"
            >
              <Play className="mr-2 h-4 w-4" />
              {isRunning ? 'Running...' : 'Start Titration'}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setPhData([]);
                setVolumeData([]);
              }}
              className="w-full"
              disabled={isRunning}
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>pH Curve</CardTitle>
          <CardDescription>Real-time titration curve visualization</CardDescription>
        </CardHeader>
        <CardContent>
          <canvas
            ref={canvasRef}
            width={600}
            height={300}
            className="w-full border rounded-lg bg-muted/30"
          />
          {phData.length > 0 && (
            <div className="mt-4 flex items-center justify-between">
              <Badge variant="secondary">
                Current pH: {phData[phData.length - 1]?.toFixed(2)}
              </Badge>
              <Badge variant="outline">
                Volume Added: {volumeData[volumeData.length - 1]?.toFixed(1)} mL
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

// Projectile Motion Simulation
const ProjectileMotionLab: React.FC = () => {
  const [velocity, setVelocity] = useState(50);
  const [angle, setAngle] = useState(45);
  const [gravity, setGravity] = useState(9.8);
  const [isRunning, setIsRunning] = useState(false);
  const [projectilePos, setProjectilePos] = useState({ x: 0, y: 0 });
  const [trajectory, setTrajectory] = useState<{ x: number; y: number }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const calculateTrajectory = () => {
    const rad = (angle * Math.PI) / 180;
    const vx = velocity * Math.cos(rad);
    const vy = velocity * Math.sin(rad);
    const points: { x: number; y: number }[] = [];

    for (let t = 0; t <= 10; t += 0.05) {
      const x = vx * t;
      const y = vy * t - 0.5 * gravity * t * t;
      if (y < 0) break;
      points.push({ x, y });
    }

    return points;
  };

  const runSimulation = () => {
    setIsRunning(true);
    const points = calculateTrajectory();
    setTrajectory([]);

    let step = 0;
    const interval = setInterval(() => {
      if (step >= points.length) {
        clearInterval(interval);
        setIsRunning(false);
        toast.success('Simulation complete!');
        return;
      }
      setProjectilePos(points[step]);
      setTrajectory(prev => [...prev, points[step]]);
      step++;
    }, 30);
  };

  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw ground
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 280);
      ctx.lineTo(600, 280);
      ctx.stroke();

      // Draw trajectory
      if (trajectory.length > 1) {
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        const scale = 2;
        trajectory.forEach((point, i) => {
          const x = 50 + point.x * scale;
          const y = 280 - point.y * scale;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      }

      // Draw projectile
      const scale = 2;
      const px = 50 + projectilePos.x * scale;
      const py = 280 - projectilePos.y * scale;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();

      // Draw velocity vector
      const rad = (angle * Math.PI) / 180;
      const vx = velocity * Math.cos(rad) * 0.5;
      const vy = velocity * Math.sin(rad) * 0.5;
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + vx, py - vy);
      ctx.stroke();
    }
  }, [projectilePos, trajectory, velocity, angle]);

  const maxRange = (velocity * velocity * Math.sin((2 * angle * Math.PI) / 180)) / gravity;
  const maxHeight = (velocity * velocity * Math.sin((angle * Math.PI) / 180) ** 2) / (2 * gravity);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Initial Velocity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>{velocity} m/s</Label>
              </div>
              <Slider
                value={[velocity]}
                onValueChange={(v) => setVelocity(v[0])}
                min={10}
                max={100}
                step={5}
                disabled={isRunning}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Launch Angle</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>{angle}°</Label>
              </div>
              <Slider
                value={[angle]}
                onValueChange={(v) => setAngle(v[0])}
                min={0}
                max={90}
                step={5}
                disabled={isRunning}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Gravity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>{gravity} m/s²</Label>
              </div>
              <Slider
                value={[gravity]}
                onValueChange={(v) => setGravity(v[0])}
                min={1}
                max={20}
                step={0.5}
                disabled={isRunning}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              onClick={runSimulation}
              disabled={isRunning}
              className="w-full"
              size="sm"
            >
              <Play className="mr-2 h-4 w-4" />
              Launch
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setProjectilePos({ x: 0, y: 0 });
                setTrajectory([]);
              }}
              className="w-full"
              size="sm"
              disabled={isRunning}
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Trajectory Visualization</CardTitle>
          </CardHeader>
          <CardContent>
            <canvas
              ref={canvasRef}
              width={600}
              height={300}
              className="w-full border rounded-lg bg-muted/30"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Max Range</span>
              <Badge variant="secondary">{maxRange.toFixed(1)} m</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Max Height</span>
              <Badge variant="secondary">{maxHeight.toFixed(1)} m</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Flight Time</span>
              <Badge variant="secondary">
                {((2 * velocity * Math.sin((angle * Math.PI) / 180)) / gravity).toFixed(2)} s
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Logic Gates Simulation
const LogicGatesLab: React.FC = () => {
  const [inputA, setInputA] = useState(0);
  const [inputB, setInputB] = useState(0);
  const [selectedGate, setSelectedGate] = useState<'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR'>('AND');

  const gates = {
    AND: (a: number, b: number) => a & b,
    OR: (a: number, b: number) => a | b,
    NOT: (a: number) => a ^ 1,
    NAND: (a: number, b: number) => ~(a & b) & 1,
    NOR: (a: number, b: number) => ~(a | b) & 1,
    XOR: (a: number, b: number) => a ^ b,
  };

  const output = selectedGate === 'NOT' 
    ? gates.NOT(inputA)
    : gates[selectedGate](inputA, inputB);

  const truthTables: Record<string, number[][]> = {
    AND: [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]],
    OR: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]],
    NOT: [[0, 1], [1, 0]],
    NAND: [[0, 0, 1], [0, 1, 1], [1, 0, 1], [1, 1, 0]],
    NOR: [[0, 0, 1], [0, 1, 0], [1, 0, 0], [1, 1, 0]],
    XOR: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]],
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Logic Gate Simulator</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-center gap-2 flex-wrap">
              {Object.keys(gates).map((gate) => (
                <Button
                  key={gate}
                  variant={selectedGate === gate ? 'default' : 'outline'}
                  onClick={() => setSelectedGate(gate as typeof selectedGate)}
                  size="sm"
                >
                  {gate}
                </Button>
              ))}
            </div>

            <div className="flex items-center justify-center gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Label className="w-8">A</Label>
                  <Button
                    variant={inputA ? 'default' : 'outline'}
                    onClick={() => setInputA(inputA ^ 1)}
                    className={`w-12 ${inputA ? 'bg-green-500 hover:bg-green-600' : ''}`}
                  >
                    {inputA}
                  </Button>
                </div>
                {selectedGate !== 'NOT' && (
                  <div className="flex items-center gap-4">
                    <Label className="w-8">B</Label>
                    <Button
                      variant={inputB ? 'default' : 'outline'}
                      onClick={() => setInputB(inputB ^ 1)}
                      className={`w-12 ${inputB ? 'bg-green-500 hover:bg-green-600' : ''}`}
                    >
                      {inputB}
                    </Button>
                  </div>
                )}
              </div>

              <div className="text-4xl font-bold text-muted-foreground">→</div>

              <div className="text-center">
                <div className={`w-20 h-20 rounded-lg flex items-center justify-center text-3xl font-bold ${
                  output ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                }`}>
                  {output}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Output</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Truth Table</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  {selectedGate !== 'NOT' && <th className="text-left py-2">A</th>}
                  <th className="text-left py-2">{selectedGate === 'NOT' ? 'Input' : 'B'}</th>
                  <th className="text-left py-2">Output</th>
                </tr>
              </thead>
              <tbody>
                {truthTables[selectedGate].map((row, i) => (
                  <tr key={i} className="border-b last:border-0">
                    {row.map((val, j) => (
                      <td key={j} className="py-2">
                        <Badge variant={val ? 'default' : 'secondary'}>{val}</Badge>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Neural Network Simulation
const NeuralNetworkLab: React.FC = () => {
  const [stimulus, setStimulus] = useState(50);
  const [threshold, setThreshold] = useState(55);
  const [isRunning, setIsRunning] = useState(false);
  const [membranePotential, setMembranePotential] = useState(-70);
  const [, setTimeData] = useState<number[]>([]);
  const [potentialData, setPotentialData] = useState<number[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const runSimulation = () => {
    setIsRunning(true);
    setTimeData([]);
    setPotentialData([]);

    const dt = 0.1;
    let v = -70;
    let t = 0;
    const times: number[] = [];
    const potentials: number[] = [];

    const interval = setInterval(() => {
      if (t > 50) {
        clearInterval(interval);
        setIsRunning(false);
        toast.success('Action potential simulation complete!');
        return;
      }

      // Simple integrate-and-fire model
      const input = stimulus > threshold ? (stimulus - threshold) * 0.5 : 0;
      
      if (v >= 30) {
        // Spike and reset
        v = -75;
      } else if (v > -55) {
        // Depolarization
        v += (input + 10) * dt;
      } else {
        // Resting potential with leak
        v += (-70 - v) * 0.1 * dt + input * dt;
      }

      times.push(t);
      potentials.push(v);
      setMembranePotential(v);
      setTimeData([...times]);
      setPotentialData([...potentials]);
      t += dt;
    }, 50);
  };

  useEffect(() => {
    if (canvasRef.current && potentialData.length > 0) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw axes
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(50, 20);
      ctx.lineTo(50, 250);
      ctx.lineTo(550, 250);
      ctx.stroke();

      // Labels
      ctx.fillStyle = '#64748b';
      ctx.font = '12px sans-serif';
      ctx.fillText('mV', 15, 135);
      ctx.fillText('Time (ms)', 250, 280);

      // Y-axis labels
      for (let i = -80; i <= 40; i += 20) {
        const y = 250 - ((i + 80) / 120) * 230;
        ctx.fillText(i.toString(), 25, y);
      }

      // Plot data
      if (potentialData.length > 1) {
        ctx.strokeStyle = '#8b5cf6';
        ctx.lineWidth = 2;
        ctx.beginPath();

        potentialData.forEach((pot, i) => {
          const x = 50 + (i / potentialData.length) * 500;
          const y = 250 - ((pot + 80) / 120) * 230;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Threshold line
        ctx.strokeStyle = '#ef4444';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        const threshY = 250 - ((-55 + 80) / 120) * 230;
        ctx.moveTo(50, threshY);
        ctx.lineTo(550, threshY);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }, [potentialData]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Stimulus Intensity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>{stimulus} μA</Label>
              </div>
              <Slider
                value={[stimulus]}
                onValueChange={(v) => setStimulus(v[0])}
                min={0}
                max={100}
                step={5}
                disabled={isRunning}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Threshold Potential</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>{threshold} μA</Label>
              </div>
              <Slider
                value={[threshold]}
                onValueChange={(v) => setThreshold(v[0])}
                min={30}
                max={80}
                step={5}
                disabled={isRunning}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              onClick={runSimulation}
              disabled={isRunning}
              className="w-full"
            >
              <Activity className="mr-2 h-4 w-4" />
              {isRunning ? 'Simulating...' : 'Stimulate'}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setTimeData([]);
                setPotentialData([]);
                setMembranePotential(-70);
              }}
              className="w-full"
              disabled={isRunning}
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Membrane Potential</CardTitle>
            <CardDescription>Action potential generation</CardDescription>
          </CardHeader>
          <CardContent>
            <canvas
              ref={canvasRef}
              width={600}
              height={300}
              className="w-full border rounded-lg bg-muted/30"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Neuron Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Membrane Potential</span>
              <Badge variant={membranePotential > -55 ? 'default' : 'secondary'}>
                {membranePotential.toFixed(1)} mV
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">State</span>
              <Badge variant={membranePotential > 30 ? 'destructive' : membranePotential > -55 ? 'default' : 'outline'}>
                {membranePotential > 30 ? 'Repolarizing' : membranePotential > -55 ? 'Depolarizing' : 'Resting'}
              </Badge>
            </div>
            <div className="mt-4 p-3 bg-muted rounded-lg text-sm">
              <p className="font-medium mb-1">Phases:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Resting: -70 mV</li>
                <li>• Threshold: -55 mV</li>
                <li>• Depolarization: Na+ influx</li>
                <li>• Repolarization: K+ efflux</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Main Virtual Labs Page
export const StudentVirtualLabs: React.FC = () => {
  const simulations = [
    {
      id: 'titration',
      name: 'Chemistry Titration',
      description: 'Simulate acid-base titration and observe pH curve',
      icon: FlaskConical,
      color: 'bg-blue-500',
      component: TitrationLab,
    },
    {
      id: 'projectile',
      name: 'Projectile Motion',
      description: 'Visualize trajectory of projectiles under gravity',
      icon: Rocket,
      color: 'bg-green-500',
      component: ProjectileMotionLab,
    },
    {
      id: 'logic',
      name: 'Logic Gates',
      description: 'Explore digital logic gates and truth tables',
      icon: Cpu,
      color: 'bg-orange-500',
      component: LogicGatesLab,
    },
    {
      id: 'neuron',
      name: 'Neural Network',
      description: 'Simulate action potential in neurons',
      icon: Brain,
      color: 'bg-purple-500',
      component: NeuralNetworkLab,
    },
  ];

  return (
    <StudentLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Virtual Labs</h1>
          <p className="text-muted-foreground">
            Interactive simulations for hands-on learning
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Simulations', value: '4', icon: Beaker },
            { label: 'Completed', value: '0', icon: Target },
            { label: 'In Progress', value: '0', icon: Activity },
            { label: 'XP Earned', value: '0', icon: Zap },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Simulations */}
        <Tabs defaultValue="titration" className="space-y-4">
          <TabsList className="grid grid-cols-2 md:grid-cols-4">
            {simulations.map((sim) => (
              <TabsTrigger key={sim.id} value={sim.id} className="flex items-center gap-2">
                <sim.icon className="h-4 w-4" />
                <span className="hidden md:inline">{sim.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {simulations.map((sim) => (
            <TabsContent key={sim.id} value={sim.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-lg ${sim.color}`}>
                        <sim.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle>{sim.name}</CardTitle>
                        <CardDescription>{sim.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <sim.component />
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </StudentLayout>
  );
};

export default StudentVirtualLabs;
