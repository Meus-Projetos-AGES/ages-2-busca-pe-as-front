import React, { useState, useEffect } from "react";
import { LineChart } from "@mui/x-charts";
import BackButton from "../../components/BackButton";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = ({ sellerId }: { sellerId: number }) => {
    const [chartType, setChartType] = useState<"faturamento" | "custo" | "lucro">(
        "faturamento"
    );
    const [data, setData] = useState({
        faturamento: { x: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], y: [] },
        custo: { x: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], y: [] },
        lucro: { x: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], y: [] },
    });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate("/home");
    };

    const handleChartChange = (type: "faturamento" | "custo" | "lucro") => {
        setChartType(type);
    };

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const year = new Date().getFullYear();
                const revenueResponse = await axios.get(`/api/${sellerId}/revenue/${year}`);
                const spendingResponse = await axios.get(`/api/${sellerId}/spending/${year}`);

                const revenue = revenueResponse.data; // Array de faturamento
                const spending = spendingResponse.data; // Array de custo

                // Calcular o lucro com base no faturamento e custo
                const profit = revenue.map((rev: number, index: number) => rev - spending[index]);

                setData({
                    faturamento: { ...data.faturamento, y: revenue },
                    custo: { ...data.custo, y: spending },
                    lucro: { ...data.lucro, y: profit },
                });
            } catch (error) {
                console.error("Erro ao buscar dados da API:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [sellerId]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-100">
                <p className="text-xl font-semibold">Carregando dados...</p>
            </div>
        );
    }

    return (
        <div className="relative flex flex-col justify-center items-center min-h-screen bg-[#FFF4EA]">
            {/* Botão de voltar */}
            <div className="absolute top-6 left-6">
                <BackButton showModalOnBack={true} onConfirmBack={handleLogout} />
            </div>

            {/* Logo */}
            <div className="flex justify-center mb-6">
                <img src="/logo.svg" alt="Logo" className="w-24 h-auto" />
            </div>

            {/* Container */}
            <div className="flex flex-col items-center p-4 bg-gray-100 min-h-screen">
                <h1 className="text-2xl font-bold mb-4">Relatórios de Desempenho</h1>
                <div className="flex gap-4 mb-6">
                    <button
                        className={`px-4 py-2 rounded ${
                            chartType === "faturamento"
                                ? "bg-blue-500 text-white"
                                : "bg-gray-200 text-gray-700"
                        }`}
                        onClick={() => handleChartChange("faturamento")}
                    >
                        Faturamento
                    </button>
                    <button
                        className={`px-4 py-2 rounded ${
                            chartType === "custo"
                                ? "bg-blue-500 text-white"
                                : "bg-gray-200 text-gray-700"
                        }`}
                        onClick={() => handleChartChange("custo")}
                    >
                        Custo
                    </button>
                    <button
                        className={`px-4 py-2 rounded ${
                            chartType === "lucro"
                                ? "bg-blue-500 text-white"
                                : "bg-gray-200 text-gray-700"
                        }`}
                        onClick={() => handleChartChange("lucro")}
                    >
                        Lucro
                    </button>
                </div>
                <div className="w-full max-w-4xl bg-white shadow rounded-lg p-4">
                    <LineChart
                        xAxis={[{ data: data[chartType].x }]}
                        series={[
                            {
                                data: data[chartType].y,
                                label: chartType.charAt(0).toUpperCase() + chartType.slice(1),
                            },
                        ]}
                        width={600}
                        height={400}
                    />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
