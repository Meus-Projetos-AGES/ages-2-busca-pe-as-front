import * as React from 'react';
import Stack from '@mui/material/Stack';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import TextField from '@mui/material/TextField';
import { BarChart } from '@mui/x-charts/BarChart';
import { axisClasses } from '@mui/x-charts/ChartsAxis';

interface DatasetItem {
    month: string;
    profit: number;
    revenue: number;
    cost: number;
}

const initialDataset: DatasetItem[] = [
    { month: 'Jan', profit: 200, revenue: 400, cost: 10 },
    { month: 'Feb', profit: 300, revenue: 500, cost: 20 },
    { month: 'Mar', profit: 250, revenue: 450, cost: 18 },
    { month: 'Apr', profit: 400, revenue: 600, cost: 30 },
    { month: 'May', profit: 350, revenue: 550, cost: 28 },
    { month: 'Jun', profit: 500, revenue: 700, cost: 40 },
    { month: 'Jul', profit: 450, revenue: 650, cost: 30 },
    { month: 'Aug', profit: 550, revenue: 750, cost: 40 },
    { month: 'Sep', profit: 600, revenue: 800, cost: 50 },
    { month: 'Oct', profit: 700, revenue: 900, cost: 60 },
    { month: 'Nov', profit: 800, revenue: 1000, cost: 70 },
    { month: 'Dec', profit: 900, revenue: 1100, cost: 80 },
];

interface TickParamsSelectorProps {
    tickPlacement: string;
    tickLabelPlacement: string;
    setTickPlacement: React.Dispatch<React.SetStateAction<string>>;
    setTickLabelPlacement: React.Dispatch<React.SetStateAction<string>>;
}

const TickParamsSelector: React.FC<TickParamsSelectorProps> = ({
                                                                   tickPlacement,
                                                                   tickLabelPlacement,
                                                                   setTickPlacement,
                                                                   setTickLabelPlacement,
                                                               }) => {
    return (
        <Stack direction="column" justifyContent="space-between" sx={{ width: '100%' }}>
            <FormControl>
                <FormLabel id="tick-placement-radio-buttons-group-label">tickPlacement</FormLabel>
                <RadioGroup
                    row
                    aria-labelledby="tick-placement-radio-buttons-group-label"
                    name="tick-placement"
                    value={tickPlacement}
                    onChange={(event) => setTickPlacement(event.target.value)}
                >
                    <FormControlLabel value="start" control={<Radio />} label="start" />
                    <FormControlLabel value="end" control={<Radio />} label="end" />
                    <FormControlLabel value="middle" control={<Radio />} label="middle" />
                    <FormControlLabel value="extremities" control={<Radio />} label="extremities" />
                </RadioGroup>
            </FormControl>
            <FormControl>
                <FormLabel id="label-placement-radio-buttons-group-label">tickLabelPlacement</FormLabel>
                <RadioGroup
                    row
                    aria-labelledby="label-placement-radio-buttons-group-label"
                    name="label-placement"
                    value={tickLabelPlacement}
                    onChange={(event) => setTickLabelPlacement(event.target.value)}
                >
                    <FormControlLabel value="tick" control={<Radio />} label="tick" />
                    <FormControlLabel value="middle" control={<Radio />} label="middle" />
                </RadioGroup>
            </FormControl>
        </Stack>
    );
};

const chartSetting = {
    yAxis: [
        {
            label: 'Valores (R$)',
        },
    ],
    series: [
        {
            dataKey: 'profit',
            label: 'Lucro',
            stack: 'finance',
            color: '#4caf50',
            valueLabelDisplay: 'auto',
            valueFormatter: (value: number) => `R$ ${value.toFixed(2)} (${((value / 400) * 100).toFixed(2)}%)`,
        },
        {
            dataKey: 'revenue',
            label: 'Faturamento',
            stack: 'finance',
            color: '#2196f3',
            valueLabelDisplay: 'auto',
            valueFormatter: (value: number) => `R$ ${value.toFixed(2)}`,
        },
        {
            dataKey: 'cost',
            label: 'Custo',
            stack: 'finance',
            color: '#f44336',
            valueLabelDisplay: 'auto',
            valueFormatter: (value: number) => `R$ ${value.toFixed(2)} (${((value / 400) * 100).toFixed(2)}%)`,
        },
    ],
    height: 300,
    sx: {
        [`& .${axisClasses.directionY} .${axisClasses.label}`]: {
            transform: 'translateX(-10px)',
        },
    },
};

const TickPlacementBars: React.FC = () => {
    const [tickPlacement, setTickPlacement] = React.useState<string>('middle');
    const [tickLabelPlacement, setTickLabelPlacement] = React.useState<string>('middle');
    const [dataset, setDataset] = React.useState<DatasetItem[]>(initialDataset);

    const handleInputChange = (index: number, field: keyof DatasetItem, value: number) => {
        const updatedDataset = [...dataset];
        updatedDataset[index][field] = value;
        setDataset(updatedDataset);
    };

    return (
        <div style={{ width: '100%', height: '400px' }}>
            <TickParamsSelector
                tickPlacement={tickPlacement}
                tickLabelPlacement={tickLabelPlacement}
                setTickPlacement={setTickPlacement}
                setTickLabelPlacement={setTickLabelPlacement}
            />
            <Stack direction="column" spacing={2} sx={{ marginTop: 2 }}>
                {dataset.map((data, index) => (
                    <Stack key={data.month} direction="row" spacing={2}>
                        <TextField
                            label={`${data.month} - Lucro`}
                            type="number"
                            value={data.profit}
                            onChange={(e) => handleInputChange(index, 'profit', Number(e.target.value))}
                        />
                        <TextField
                            label={`${data.month} - Faturamento`}
                            type="number"
                            value={data.revenue}
                            onChange={(e) => handleInputChange(index, 'revenue', Number(e.target.value))}
                        />
                        <TextField
                            label={`${data.month} - Custo`}
                            type="number"
                            value={data.cost}
                            onChange={(e) => handleInputChange(index, 'cost', Number(e.target.value))}
                        />
                    </Stack>
                ))}
            </Stack>
            <BarChart
                dataset={dataset}
                xAxis={[{ scaleType: 'band', dataKey: 'month', tickPlacement, tickLabelPlacement }]}
                {...chartSetting}
            />
        </div>
    );
};

export default TickPlacementBars;
